from flask import Blueprint, request, Response, stream_with_context
from flask_cors import cross_origin
import requests
import os
import json

deepseek_routes = Blueprint('deepseek', __name__)
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY")

@deepseek_routes.route('/stream', methods=['POST', 'OPTIONS'])
@cross_origin(origin="http://localhost:3000")  # Optional: adds per-route CORS
def stream_chat():
    if request.method == 'OPTIONS':
        return '', 204  # Preflight response

    user_message = request.json.get("message")

    def generate():
        try:
            response = requests.post(
                "https://api.deepseek.com/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {DEEPSEEK_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                  "model": "deepseek-chat",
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
