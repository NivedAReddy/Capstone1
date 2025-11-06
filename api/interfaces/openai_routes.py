import tempfile
import traceback
from flask import Blueprint, jsonify, request, Response, stream_with_context
from flask_cors import cross_origin
import openai
from datetime import datetime
from supabase import create_client, Client
import requests
import os
import json

import supabase

openai_routes = Blueprint('openai', __name__, url_prefix='/api/openai')
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_API_URL = os.getenv("OPENAI_API_URL")

@openai_routes.route('/stream', methods=['POST', 'OPTIONS'])
@cross_origin(origin="http://localhost:3000")  # Optional: adds per-route CORS
def stream_chat():
    if request.method == 'OPTIONS':
        return '', 204  # Preflight response

    user_message = request.json.get("message")

    def generate():
        try:
            response = requests.post(
                OPENAI_API_URL,
                headers={
                    "Authorization": f"Bearer {OPENAI_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                  "model": "gpt-4o",
                  "messages": [
                    { "role": "system", "content": "Respond concisely and directly. Limit responses to 2-3 sentences." },
                    { "role": "user", "content": user_message }
                  ],
                  "temperature": 0.7,
                  "max_tokens": 150,
                  "stream": True
                }
            )

            for line in response.iter_lines():
                if line:
                    decoded_line = line.decode("utf-8")
                    if decoded_line.startswith("data: "):
                        data_json = decoded_line.removeprefix("data: ").strip()
                        if data_json == "[DONE]":
                            break
                        data = json.loads(data_json)
                        chunk = data["choices"][0]["delta"].get("content", "")
                        yield chunk
        except Exception as e:
            yield f"[Error] {str(e)}"

    return Response(stream_with_context(generate()), mimetype='text/plain')


# ------------------ Essay Outline Generation Endpoint (using ChatGPT) ------------------

@openai_routes.route('/generate-outline', methods=['POST'])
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

        # Set up OpenAI client with ChatGPT settings
        client = openai.OpenAI(api_key=OPENAI_API_KEY)

        response = client.chat.completions.create(
            model="gpt-4o",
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

# ------------------ Resume Upload & Feedback Endpoint (using ChatGPT) ------------------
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

@openai_routes.route('/upload-resume', methods=['POST'])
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
        openai.api_key = OPENAI_API_KEY

        client = openai.OpenAI(api_key=OPENAI_API_KEY)

        response = client.chat.completions.create(
            model="gpt-4o",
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