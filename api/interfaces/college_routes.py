import os
import tempfile
from flask import Blueprint, jsonify, request
from datetime import datetime
import openai 
from supabase import create_client, Client
import httpx
from dotenv import load_dotenv
from domain.college import APIResponse  # used in college search endpoint
import traceback
from os.path import join, dirname
from openai import OpenAI

college_routes = Blueprint('colleges', __name__)
# Since college_routes.py is in "api/interfaces" and .env is in "api",
# we need to go up one directory:
load_dotenv(join(dirname(__file__), '..', '.env'))

# Configuration for the College Scorecard API 
API_KEY = os.getenv('COLLEGE_SCORECARD_API_KEY')
BASE_URL = 'https://api.data.gov/ed/collegescorecard/v1/schools'

# Configure DeepSeek API via OpenAI SDK
# (No need to explicitly create a separate client—just update openai's settings before calling)
DEEPSEEK_API_URL = os.getenv("DEEPSEEK_API_URL")
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY")

# Configure Supabase
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

#print("SUPABASE_URL:", os.getenv("SUPABASE_URL"))
#print("SUPABASE_KEY:", os.getenv("SUPABASE_KEY"))

# ------------------ College Search Endpoint ------------------
@college_routes.route('/api/colleges/search')
def search_colleges():
    params = {
        'api_key': API_KEY,
        'per_page': '20',
    }
    if name := request.args.get('name'):
        params['school.name'] = name
    min_acceptance = request.args.get('min_acceptance', '0')
    max_acceptance = request.args.get('max_acceptance', '1')
    if min_acceptance or max_acceptance:
        params['admissions.admission_rate.overall__range'] = f'{min_acceptance}..{max_acceptance}'
    min_act = request.args.get('min_act', '1')
    max_act = request.args.get('max_act', '36')
    if min_act or max_act:
        params['admissions.act_scores.midpoint.cumulative__range'] = f'{min_act}..{max_act}'
    min_tuition_in = request.args.get('min_tuition_in', '0')
    max_tuition_in = request.args.get('max_tuition_in', '70000')
    if min_tuition_in or max_tuition_in:
        params['cost.tuition.in_state__range'] = f'{min_tuition_in}..{max_tuition_in}'
    min_tuition_out = request.args.get('min_tuition_out', '0')
    max_tuition_out = request.args.get('max_tuition_out', '70000')
    if min_tuition_out or max_tuition_out:
        params['cost.tuition.out_of_state__range'] = f'{min_tuition_out}..{max_tuition_out}'
    if request.args.get('historically_black') == 'true':
        params['school.minority_serving.historically_black'] = 1
    if request.args.get('predominantly_black') == 'true':
        params['school.minority_serving.predominantly_black'] = 1
    if request.args.get('hispanic') == 'true':
        params['school.minority_serving.hispanic'] = 1
    if request.args.get('tribal') == 'true':
        params['school.minority_serving.tribal'] = 1
    if request.args.get('nant') == 'true':
        params['school.minority_serving.nant'] = 1
    if request.args.get('aanipi') == 'true':
        params['school.minority_serving.aanipi'] = 1
    if request.args.get('online_only') == 'true':
        params['school.online_only'] = 1

    print("final params:", params)
    
    try:
        response = httpx.get(BASE_URL, params=params)
        response.raise_for_status()
        response_json = response.json()
        try:
            api_response = APIResponse.model_validate(response_json)
            return jsonify(api_response.model_dump())
        except Exception as validation_error:
            print("Validation Error:", validation_error)
            return jsonify({'error': str(validation_error)}), 400
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'error': str(e)}), 500

# ------------------ Essay Outline Generation Endpoint (using DeepSeek) ------------------

@college_routes.route('/generate-outline', methods=['POST'])
def generate_outline():
    responses = request.get_json()
    if not responses:
        return jsonify({"error": "Missing responses"}), 400

    try:
        prompt = f"""
Based on the provided responses, generate an outline for a college personal statement.

Responses:
- About myself: {responses.get('aboutYourself')}
- Unique quality: {responses.get('uniqueQuality')}
- Story about someone I love: {responses.get('storyAboutLovedOne')}
- What colleges should know about me: {responses.get('collegeInfo')}
        """

        # Set up OpenAI client with DeepSeek settings
        client = OpenAI(api_key=DEEPSEEK_API_KEY, base_url=DEEPSEEK_API_URL)

        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[
                {
                    "role": "system",
                    "content": "You are an assistant that generates outlines for college personal statements based on user responses."
                },
                {"role": "user", "content": prompt}
            ],
            max_tokens=800,
            temperature=0.7,
        )

        response_text = response.choices[0].message.content.strip()
        outline = {
            "introduction": responses.get("aboutYourself"),
            "uniqueTrait": responses.get("uniqueQuality"),
            "story": responses.get("storyAboutLovedOne"),
            "collegeGoal": responses.get("collegeInfo"),
            "aiOutline": response_text
        }

        # Save to Supabase
        supabase.table("outlines").insert([{"responses": responses, "outline": outline}]).execute()
        return jsonify({"outline": outline}), 200
    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

# ------------------ Resume Upload & Feedback Endpoint (using DeepSeek) ------------------
def extract_text(file_path, mime_type):
    extension = os.path.splitext(file_path)[1].lower()
    if extension == '.pdf':
        from PyPDF2 import PdfReader
        reader = PdfReader(file_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() or ""
        return text
    elif extension == '.docx':
        from docx import Document
        doc = Document(file_path)
        return "\n".join([para.text for para in doc.paragraphs])
    else:
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()

@college_routes.route('/upload-resume', methods=['POST'])
def upload_resume():
    if 'resume' not in request.files:
        return jsonify({"error": "No file uploaded."}), 400

    resume_file = request.files['resume']
    if resume_file.filename == "":
        return jsonify({"error": "No selected file."}), 400

    try:
        extension = os.path.splitext(resume_file.filename)[1]
        with tempfile.NamedTemporaryFile(delete=False, suffix=extension) as tmp:
            tmp.write(resume_file.read())
            tmp_path = tmp.name

        resume_text = extract_text(tmp_path, resume_file.mimetype)
        os.remove(tmp_path)

        prompt = f"""
Please review the following resume and provide at specific recommendations on how it can be improved. Be constructive and focus on content, structure, and clarity.

Resume Content:
{resume_text}
        """
        # Configure OpenAI SDK to use DeepSeek for resume feedback
        openai.api_key = DEEPSEEK_API_KEY
        openai.api_base = DEEPSEEK_API_URL

        client = OpenAI(api_key=DEEPSEEK_API_KEY, base_url=DEEPSEEK_API_URL)

        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[
                {"role": "system", "content": "You are a professional career coach who provides detailed feedback on resumes."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=800,
        )
        feedback = response.choices[0].message['content'].strip()
        data = {
            "uploaded_at": datetime.utcnow().isoformat(),
            "resume_content": resume_text,
            "feedback": feedback
        }
        supabase.table("resume_feedback").insert([data]).execute()
        return jsonify({"feedback": feedback}), 200
    except Exception as e:
        print("Error processing resume:", e)
        return jsonify({"error": "Error processing resume."}), 500