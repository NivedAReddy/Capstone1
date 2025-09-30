import os
from dotenv import load_dotenv
from supabase import create_client
from flask import Blueprint, request, jsonify

# Load environment variables from .env file
load_dotenv()

# Create blueprint with a name that matches import
auth_routes = Blueprint('auth_routes', __name__, url_prefix='/api/auth')

# Get Supabase credentials with proper error handling
supabase_url = os.environ.get("SUPABASE_URL")
supabase_key = os.environ.get("SUPABASE_KEY")

if not supabase_url or not supabase_key:
    raise ValueError("SUPABASE_URL and SUPABASE_KEY environment variables must be set")

# Initialize Supabase client
supabase = create_client(supabase_url, supabase_key)


@auth_routes.route('/signup', methods=['POST'])
def signup():
    data = request.json
    
    # Extract user data
    email = data.get('email')
    password = data.get('password')
    user_metadata = {
        'first_name': data.get('firstName'),
        'last_name': data.get('lastName'),
        'high_school': data.get('highSchool'),
        'graduation_year': data.get('graduationYear')
    }
    
    try:
        # Create user in Supabase
        response = supabase.auth.sign_up({
            'email': email,
            'password': password,
            'options': {
                'data': user_metadata
            }
        })
        
        if response.error:
            return jsonify({"message": response.error.message}), 400
        
        # Return user data and session
        return jsonify({
            "message": "User created successfully",
            "access_token": response.data.session.access_token,
            "user": {
                "id": response.data.user.id,
                "email": response.data.user.email,
                "firstName": user_metadata.get('first_name'),
                "lastName": user_metadata.get('last_name'),
                "highSchool": user_metadata.get('high_school'),
                "graduationYear": user_metadata.get('graduation_year')
            }
        }), 201
    
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@auth_routes.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    try:
        # Sign in with Supabase
        response = supabase.auth.sign_in_with_password({
            'email': email,
            'password': password
        })
        
        if response.error:
            return jsonify({"message": response.error.message}), 401
        
        # Extract user metadata
        user_metadata = response.data.user.user_metadata or {}
        
        # Return user data and session
        return jsonify({
            "message": "Login successful",
            "access_token": response.data.session.access_token,
            "user": {
                "id": response.data.user.id,
                "email": response.data.user.email,
                "firstName": user_metadata.get('first_name', ''),
                "lastName": user_metadata.get('last_name', ''),
                "highSchool": user_metadata.get('high_school', ''),
                "graduationYear": user_metadata.get('graduation_year', '')
            }
        }), 200
    
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@auth_routes.route('/me', methods=['GET'])
def get_current_user():
    # Get the auth token from the request header
    auth_header = request.headers.get('Authorization')
    
    if not auth_header or not auth_header.startswith('Bearer '):
        return jsonify({"message": "No valid token provided"}), 401
    
    token = auth_header.split(' ')[1]
    
    try:
        # Get user from Supabase
        response = supabase.auth.get_user(token)
        
        if response.error:
            return jsonify({"message": response.error.message}), 401
        
        # Extract user metadata
        user = response.data.user
        user_metadata = user.user_metadata or {}
        
        return jsonify({
            "id": user.id,
            "email": user.email,
            "firstName": user_metadata.get('first_name', ''),
            "lastName": user_metadata.get('last_name', ''),
            "highSchool": user_metadata.get('high_school', ''),
            "graduationYear": user_metadata.get('graduation_year', '')
        }), 200
    
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@auth_routes.route('/validate', methods=['GET'])
def validate_token():
    # Get the auth token from the request header
    auth_header = request.headers.get('Authorization')
    
    if not auth_header or not auth_header.startswith('Bearer '):
        return jsonify({"message": "No valid token provided"}), 401
    
    token = auth_header.split(' ')[1]
    
    try:
        # Validate token with Supabase
        response = supabase.auth.get_user(token)
        
        if response.error:
            return jsonify({"message": response.error.message}), 401
        
        return jsonify({"valid": True, "user_id": response.data.user.id}), 200
    
    except Exception as e:
        return jsonify({"message": str(e)}), 500