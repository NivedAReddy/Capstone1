from flask import Blueprint, request, Response, stream_with_context
from flask_cors import cross_origin
import requests
import os
import json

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
