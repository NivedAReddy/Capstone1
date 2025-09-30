from flask import Flask
from interfaces.auth_routes import auth_routes
from interfaces.college_routes import college_routes
from interfaces.database_routes import database_routes
from interfaces.profile_routes import profile_routes
from interfaces.deepseek_routes import deepseek_routes
from flask_cors import CORS
from dotenv import load_dotenv
import os

# Load environment variables from .env file
load_dotenv()

# Now you can access environment variables
supabase_url = os.getenv("SUPABASE_URL")
supabase_key = os.getenv("SUPABASE_KEY")

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)
app.register_blueprint(college_routes)
app.register_blueprint(auth_routes)
app.register_blueprint(database_routes)
app.register_blueprint(profile_routes)
app.register_blueprint(deepseek_routes, url_prefix='/api/deepseek')

if __name__ == '__main__':
    app.run(host='0.0.0.0', debug=True, port=5000)