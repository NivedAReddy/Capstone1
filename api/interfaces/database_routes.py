import os
from dotenv import load_dotenv
from flask import Blueprint, jsonify, request
from supabase import Client, create_client

from domain.college import College

load_dotenv()
url: str = os.getenv("SUPABASE_URL")
key: str = os.getenv("SUPABASE_KEY")
supabase: Client = create_client(url, key)

database_routes = Blueprint('database', __name__)

# Inserts an instance of the college model using the currently logged in user for the user_id (domain/college.py)
@database_routes.route('/api/database/insert', methods=['POST'])
def insert_college():
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'No token provided'}), 401

        token = auth_header.split(' ')[1]
        user = supabase.auth.get_user(token)
        user_id = user.user.id

        college_data = request.get_json()
            
        try:
            insert_data = {
                'user_id': user_id,
                'college_name': college_data.get('latest', {}).get('school', {}).get('name'),
                'city': college_data.get('latest', {}).get('school', {}).get('city'),
                'state': college_data.get('latest', {}).get('school', {}).get('state'),
                'school_url': college_data.get('latest', {}).get('school', {}).get('school_url'),
                'region_id': college_data.get('latest', {}).get('school', {}).get('region_id'),
                
                'is_men_only': bool(college_data.get('latest', {}).get('school', {}).get('men_only')),
                'is_women_only': bool(college_data.get('latest', {}).get('school', {}).get('women_only')),
                'is_online_only': bool(college_data.get('latest', {}).get('school', {}).get('online_only')),
                
                'latitude': college_data.get('location', {}).get('lat'),
                'longitude': college_data.get('location', {}).get('lon'),
                
                'student_size': college_data.get('latest', {}).get('student', {}).get('size'),
                
                'pct_white': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('white'),
                'pct_black': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('black'),
                'pct_hispanic': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('hispanic'),
                'pct_asian': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('asian'),
                'pct_nhpi': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('nhpi'),
                'pct_two_or_more': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('two_or_more'),
                'pct_non_resident_alien': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('non_resident_alien'),
                'pct_unknown': college_data.get('latest', {}).get('student', {}).get('demographics', {}).get('race_ethnicity', {}).get('unknown'),
                
                'tuition_in_state': college_data.get('latest', {}).get('cost', {}).get('tuition', {}).get('in_state'),
                'tuition_out_of_state': college_data.get('latest', {}).get('cost', {}).get('tuition', {}).get('out_of_state'),
                'books_and_supplies': college_data.get('latest', {}).get('cost', {}).get('booksupply'),
                'room_and_board': college_data.get('latest', {}).get('cost', {}).get('roomboard', {}).get('oncampus'),
                'other_expenses': college_data.get('latest', {}).get('cost', {}).get('otherexpense', {}).get('oncampus'),
                
                'admission_rate': college_data.get('latest', {}).get('admissions', {}).get('admission_rate', {}).get('overall'),
                
                'sat_reading_25th': college_data.get('latest', {}).get('admissions', {}).get('sat_scores', {}).get('percentile_25', {}).get('critical_reading'),
                'sat_reading_75th': college_data.get('latest', {}).get('admissions', {}).get('sat_scores', {}).get('percentile_75', {}).get('critical_reading'),
                'sat_math_25th': college_data.get('latest', {}).get('admissions', {}).get('sat_scores', {}).get('percentile_25', {}).get('math'),
                'sat_math_75th': college_data.get('latest', {}).get('admissions', {}).get('sat_scores', {}).get('percentile_75', {}).get('math'),
                'sat_writing_25th': college_data.get('latest', {}).get('admissions', {}).get('sat_scores', {}).get('percentile_25', {}).get('writing'),
                'sat_writing_75th': college_data.get('latest', {}).get('admissions', {}).get('sat_scores', {}).get('percentile_75', {}).get('writing'),
                
                'act_25th': college_data.get('latest', {}).get('admissions', {}).get('act_scores', {}).get('percentile_25', {}).get('cumulative'),
                'act_75th': college_data.get('latest', {}).get('admissions', {}).get('act_scores', {}).get('percentile_75', {}).get('cumulative'),
            }
            print(f"{insert_data}")

            result = supabase.table('user_colleges').insert(insert_data).execute()
            print(f"{result}")
            
            return jsonify({
                'message': 'College saved successfully',
                'data': result.data
            })
        
        except Exception as db_error:
            print(f"{str(db_error)}")
            return jsonify({'error': f'{str(db_error)}'}), 400

    except Exception as e:
        print(f"Error saving college: {str(e)}")
        return jsonify({'error': str(e)}), 400

# Provides all of a user's saved colleges as a JSON object
@database_routes.route('/api/database/list', methods=['GET'])
def get_saved_colleges():
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'No token provided'}), 401

        token = auth_header.split(' ')[1]
        user = supabase.auth.get_user(token)
        user_id = user.user.id

        result = supabase.table('user_colleges').select('*').eq('user_id', user_id).execute()

        return jsonify({
            'colleges': result.data
        })

    except Exception as e:
        print(f"Error getting saved colleges: {str(e)}")
        return jsonify({'error': str(e)}), 400

# Deletes the college specified by user_colleges table id (not College Scorecard id)
@database_routes.route('/api/database/delete/<int:college_id>', methods=['DELETE'])
def delete_saved_college(college_id):
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'No token provided'}), 401

        token = auth_header.split(' ')[1]
        user = supabase.auth.get_user(token)
        user_id = user.user.id

        # First, verify the college belongs to the user
        check_result = supabase.table('user_colleges').select('id').eq('id', college_id).eq('user_id', user_id).execute()
        
        if not check_result.data:
            return jsonify({'error': 'College not found or unauthorized'}), 404

        # If the college belongs to the user, proceed with deletion
        result = supabase.table('user_colleges').delete().eq('id', college_id).eq('user_id', user_id).execute()

        return jsonify({
            'message': 'College removed successfully',
            'data': result.data
        })

    except Exception as e:
        print(f"Error deleting college: {str(e)}")
        return jsonify({'error': str(e)}), 400