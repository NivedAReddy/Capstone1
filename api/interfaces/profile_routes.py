import os
from dotenv import load_dotenv
from flask import Blueprint, jsonify, request
from supabase import create_client, Client
import traceback
from datetime import datetime
import httpx
import backoff
from postgrest.exceptions import APIError
import time
import gotrue.errors

# Load environment variables
load_dotenv()

# Create blueprint
profile_routes = Blueprint('profile_routes', __name__, url_prefix='/api/profile')

# Initialize Supabase client
supabase_url = os.getenv("SUPABASE_URL")
supabase_key = os.getenv("SUPABASE_KEY")
supabase: Client = create_client(supabase_url, supabase_key)

# Debug route
@profile_routes.route('/debug', methods=['GET'])
def debug_profile_route():
    try:
        return jsonify({
            'status': 'success',
            'message': 'Profile debug endpoint reached',
            'environment': os.getenv('FLASK_ENV', 'development'),
            'timestamp': datetime.now().isoformat()
        }), 200
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

def get_authenticated_user():
    auth_header = request.headers.get('Authorization')
    if not auth_header or not auth_header.startswith('Bearer '):
        raise Exception("No valid token provided")

    token = auth_header.split(' ')[1]
    retries = 3

    for attempt in range(retries):
        try:
            user_response = supabase.auth.get_user(token)
            user = user_response.user
            if not user:
                raise Exception("User not found")
            return user, token
        except gotrue.errors.AuthRetryableError as e:
            print(f"AuthRetryableError (attempt {attempt + 1}): {e}")
            time.sleep(0.5 * (attempt + 1))  # exponential backoff
        except Exception as e:
            raise e

    raise Exception("Failed to authenticate after retries")

    return user, token
    
@backoff.on_exception(backoff.expo, httpx.RemoteProtocolError, max_tries=3)
def safe_execute(query):
    return query.execute()

@profile_routes.route('/get', methods=['GET'])
def get_profile():
    try:
        user, _ = get_authenticated_user()
        user_id = user.id
        print("Authenticated User ID:", user_id)

        result = supabase.rpc('get_user_profile', {'user_uuid': user_id}).execute()

        print(f"RPC result object: {result}")
        print(f"RPC data: {result.data}")

        if result.data:
            return jsonify(result.data), 200

        return jsonify({'error': 'Profile not found'}), 400

    except Exception as e:
        print(f"Error retrieving profile: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

# Get Awards
@profile_routes.route('/awards', methods=['GET'])
def get_awards():
    try:
        user, _ = get_authenticated_user()
        print("Authenticated User ID:", user.id)

        result = safe_execute(supabase.table('awards').select('*').eq('user_id', user.id))
        print("Awards query result:", result.data)

        return jsonify(result.data or []), 200

    except httpx.RemoteProtocolError as e:
        print(f"RemoteProtocolError retrieving awards: {e}")
        return jsonify([]), 200
    except APIError as e:
        print(f"Supabase API error retrieving awards: {e}")
        return jsonify({'error': 'Error retrieving awards'}), 500
    except Exception as e:
        print(f"Unexpected error retrieving awards: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500


@profile_routes.route('/extracurriculars', methods=['GET'])
def get_extracurriculars():
    try:
        user, _ = get_authenticated_user()
        print("Authenticated User ID:", user.id)

        result = safe_execute(supabase.table('extracurriculars').select('*').eq('user_id', user.id))
        print("Extracurriculars query result:", result.data)

        return jsonify(result.data or []), 200

    except httpx.RemoteProtocolError as e:
        print(f"RemoteProtocolError retrieving extracurriculars: {e}")
        return jsonify([]), 200
    except APIError as e:
        print(f"Supabase API error retrieving extracurriculars: {e}")
        return jsonify({'error': 'Error retrieving extracurriculars'}), 500
    except Exception as e:
        print(f"Unexpected error retrieving extracurriculars: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

def normalize_nulls(value):
    return None if value in ['', None] else value

def supabase_authenticated_upsert(table_name: str, data: dict, token: str):
    url = f"{supabase_url}/rest/v1/{table_name}"
    headers = {
        "apikey": supabase_key,
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=representation"
    }

    response = httpx.post(url, headers=headers, json=[data])

    if response.status_code >= 400:
        print("HTTP Response Text:", response.text)
        response.raise_for_status()

    if response.content and response.status_code != 204:
        return response.json()
    else:
        return {"message": "No content returned (likely success)"}

@profile_routes.route('/update', methods=['POST'])
def update_profile():
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'No valid token provided'}), 401

        token = auth_header.split(' ')[1]
        user_response = supabase.auth.get_user(token)
        user = user_response.user
        if not user:
            return jsonify({'error': 'User not found'}), 401

        user_id = str(user.id)
        profile_data = request.json

        user_profile_data = {
            'id': user_id,
            'full_name': normalize_nulls(profile_data.get('full_name')),
            'age': normalize_nulls(profile_data.get('age')),
            'gender': normalize_nulls(profile_data.get('gender')),
            'school': normalize_nulls(profile_data.get('school')),
            'graduation_year': normalize_nulls(profile_data.get('graduation_year')),
            'gpa': normalize_nulls(profile_data.get('gpa')),
            'rank': normalize_nulls(profile_data.get('rank')),
            'sat_score': normalize_nulls(profile_data.get('sat_score')),
            'act_score': normalize_nulls(profile_data.get('act_score'))
        }

        print("Upserting user_profiles:", user_profile_data)
        res1 = supabase_authenticated_upsert('user_profiles', user_profile_data, token)
        print("User Profile Upsert Result:", res1)

        return jsonify({'message': 'Profile updated successfully'}), 200

    except Exception as e:
        print("Exception during profile update:")
        if hasattr(e, 'args') and e.args:
            print("Supabase error response:", e.args[0])
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@profile_routes.route('/awards', methods=['POST'])
def add_award():
    try:
        user, token = get_authenticated_user()
        new_award = request.json
        new_award['user_id'] = user.id

        print("Adding award:", new_award)

        url = f"{supabase_url}/rest/v1/awards"
        headers = {
            "apikey": supabase_key,
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "Prefer": "return=representation"
        }

        response = httpx.post(url, headers=headers, json=[new_award])

        if response.status_code >= 400:
            print("HTTP Error:", response.text)
            response.raise_for_status()

        return jsonify(response.json()[0]), 200

    except Exception as e:
        print("Error adding award:", e)
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@profile_routes.route('/extracurriculars', methods=['POST'])
def add_extracurricular():
    try:
        user, token = get_authenticated_user()
        new_extracurricular = request.json
        new_extracurricular['user_id'] = user.id

        print("🎭 Adding extracurricular:", new_extracurricular)

        url = f"{supabase_url}/rest/v1/extracurriculars"
        headers = {
            "apikey": supabase_key,
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "Prefer": "return=representation"
        }

        response = httpx.post(url, headers=headers, json=[new_extracurricular])

        if response.status_code >= 400:
            print("HTTP Error:", response.text)
            response.raise_for_status()

        return jsonify(response.json()[0]), 200

    except Exception as e:
        print("Error adding extracurricular:", e)
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@profile_routes.route('/awards/<string:award_id>', methods=['DELETE'])
def delete_award(award_id):
    try:
        user, token = get_authenticated_user()

        print(f"Deleting award: {award_id} for user: {user.id}")

        url = f"{supabase_url}/rest/v1/awards?id=eq.{award_id}"
        headers = {
            "apikey": supabase_key,
            "Authorization": f"Bearer {token}",
            "Prefer": "return=representation"
        }

        response = httpx.delete(url, headers=headers)

        if response.status_code >= 400:
            print("Award delete error:", response.text)
            response.raise_for_status()

        return jsonify({'message': 'Award deleted successfully'}), 200

    except Exception as e:
        print("Exception deleting award:", e)
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@profile_routes.route('/extracurriculars/<string:extracurricular_id>', methods=['DELETE'])
def delete_extracurricular(extracurricular_id):
    try:
        user, token = get_authenticated_user()

        print(f"Deleting extracurricular: {extracurricular_id} for user: {user.id}")

        url = f"{supabase_url}/rest/v1/extracurriculars?id=eq.{extracurricular_id}"
        headers = {
            "apikey": supabase_key,
            "Authorization": f"Bearer {token}",
            "Prefer": "return=representation"
        }

        response = httpx.delete(url, headers=headers)

        if response.status_code >= 400:
            print("Extracurricular delete error:", response.text)
            response.raise_for_status()

        return jsonify({'message': 'Extracurricular deleted successfully'}), 200

    except Exception as e:
        print("Exception deleting extracurricular:", e)
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500
