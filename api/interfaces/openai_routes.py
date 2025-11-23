import tempfile
import traceback
from flask import Blueprint, jsonify, request, Response, stream_with_context
import openai
from datetime import datetime
from supabase import create_client, Client
import requests
import os
import json

import supabase

openai_routes = Blueprint('openai_routes', __name__, url_prefix='/api/openai')
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_API_URL = os.getenv("OPENAI_API_URL")

# Configure Supabase
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

@openai_routes.route('/stream', methods=['POST', 'OPTIONS'])
def stream_chat():
    if request.method == 'OPTIONS':
        return '', 204  # Preflight response
    
    user_message = request.json.get("message")

    @stream_with_context
    def generate():
        yield ""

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
                },
                stream=True
            )

            # If OpenAI didn’t accept, show the body so we can see the reason at least
            if response.status_code != 200:
                yield f"[Error {response.status_code}] {response.text}\n"
                return


            for line in response.iter_lines(chunk_size=1, decode_unicode=True):
                if not line:
                    continue
                if line.startswith("data: "):
                    payload = line[6:].strip()
                    if payload == "[DONE]":
                        break
                    try:
                        data = json.loads(payload)
                        chunk = data["choices"][0]["delta"].get("content", "")
                        if chunk:
                            yield chunk
                    except Exception as e:
                        yield f"[ParseError] {e}\n"
        except Exception as e:
            yield f"[Error] {str(e)}"

    return Response(generate(), mimetype='text/plain')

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

# Essay Grading and Feedback Endpoint (using ChatGPT)
@openai_routes.route('/grade-essay', methods=['POST'])
def grade_essay():
    payload = request.get_json(silent=True) or {}
    essay = (payload.get('essay') or '').strip()
    context = (payload.get('context') or '').strip()  # optional (e.g., prompt, school, word cap)

    if not essay:
        return jsonify({"error": "Missing 'essay' in request body"}), 400

    wc = len(essay.split())
    chars = len(essay)

    try:
        client = openai.OpenAI(api_key=OPENAI_API_KEY)

        # A lean, explicit rubric that normalizes to 10.
        # If we want, we can tweak weights but keep them summing to 1.0
        rubric_weights = {
            "clarity_and_thesis": 0.18,
            "voice_and_authenticity": 0.18,
            "structure_and_flow": 0.18,
            "evidence_and_specificity": 0.16,
            "style_and_readability": 0.14,
            "mechanics_and_grammar": 0.10,
            "impact_and_memorability": 0.06
        }

        system_msg = (
            "You are an expert college admissions essay grader. "
            "Be fair, specific, and actionable. "
            "Use the provided rubric and weights to compute a final score on a 0–10 scale (allow .1 precision). "
                "Consider any provided context (essay prompt, school requirements, word limits) when evaluating. "
            "Cite specific lines/phrases when possible. "
            "Return ONLY valid JSON matching the schema—no extra text."
        )

        # Ask for strict JSON back
        response = client.chat.completions.create(
            model="gpt-4o",
            response_format={"type": "json_object"},
            temperature=0.2,               # low temp for consistency
            max_tokens=900,
            messages=[
                {"role": "system", "content": system_msg},
                {
                    "role": "user",
                    "content": json.dumps({
                        "essay": essay,
                        "metadata": {
                            "word_count": wc,
                            "char_count": chars,
                            "context": context
                        },
                        "rubric_weights": rubric_weights,
                            "instructions": (  
                                "Grade this essay based on the rubric. "
                                + (f"Consider this context when evaluating: {context}. " if context else "")
                                + "Factor any mentioned prompts or requirements into your assessment. Mention how it influenced your evaluation in the summary."
                        ),
                        # Tell the model the exact JSON we want back
                        "return_schema": {
                            "type": "object",
                            "required": [
                                "score",
                                "summary",
                                "rubric_scores",
                                "strengths",
                                "weaknesses",
                                "priority_fixes",
                            ],
                            "properties": {
                                "score": {
                                    "type": "number",
                                    "description": "Overall score 0–10 (weighted by rubric)."
                                },
                                "summary": {
                                    "type": "string",
                                    "description": "3–5 sentence evaluator summary that considers the context and rubric."
                                },
                                "rubric_scores": {
                                    "type": "object",
                                    "description": "Per-criterion 0–10 scores and rationale.",
                                    "properties": {
                                        "clarity_and_thesis": {"type": "object", "properties": {"score": {"type":"number"}, "reason": {"type":"string"}}},
                                        "voice_and_authenticity": {"type": "object", "properties": {"score": {"type":"number"}, "reason": {"type":"string"}}},
                                        "structure_and_flow": {"type": "object", "properties": {"score": {"type":"number"}, "reason": {"type":"string"}}},
                                        "evidence_and_specificity": {"type": "object", "properties": {"score": {"type":"number"}, "reason": {"type":"string"}}},
                                        "style_and_readability": {"type": "object", "properties": {"score": {"type":"number"}, "reason": {"type":"string"}}},
                                        "mechanics_and_grammar": {"type": "object", "properties": {"score": {"type":"number"}, "reason": {"type":"string"}}},
                                        "impact_and_memorability": {"type": "object", "properties": {"score": {"type":"number"}, "reason": {"type":"string"}}}
                                    }
                                },
                                "strengths": {
                                    "type": "array",
                                    "items": {"type": "string"},
                                    "description": "Plain-language bullets highlighting what worked well."
                                },
                                "weaknesses": {
                                    "type": "array",
                                    "items": {"type": "string"},
                                    "description": "Plain-language bullets highlighting issues."
                                },
                                "priority_fixes": {
                                    "type": "array",
                                    "description": "Top 3–5 actionable edits with examples.",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "issue": {"type": "string"},
                                            "why_it_matters": {"type": "string"},
                                            "how_to_fix": {"type": "string"},
                                            "before_example": {"type": "string"},
                                            "after_example": {"type": "string"}
                                        }
                                    }
                                }
                            }
                        }
                    })
                }
            ],
        )

        result_json = response.choices[0].message.content
        result = json.loads(result_json)

        # Return clean API payload
        return jsonify({
            "score": result.get("score"),
            "summary": result.get("summary"),
            "rubric_scores": result.get("rubric_scores"),
            "strengths": result.get("strengths", []),
            "weaknesses": result.get("weaknesses", []),
            "priority_fixes": result.get("priority_fixes", []),
            "meta": {"word_count": wc, "char_count": chars}
        }), 200

    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500