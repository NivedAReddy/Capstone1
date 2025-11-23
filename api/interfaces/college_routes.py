import os
from flask import Blueprint, jsonify, request
from supabase import create_client, Client
import httpx
from dotenv import load_dotenv
from domain.college import APIResponse  # used in college search endpoint
from os.path import join, dirname

college_routes = Blueprint('college_routes', __name__, url_prefix='/api/college')
# Since college_routes.py is in "api/interfaces" and .env is in "api",
# we need to go up one directory: (outside api/) then load .env
load_dotenv(join(dirname(__file__), '..', '.env'))

# Configuration for the College Scorecard API 
SCORECARD_API_KEY = os.getenv('COLLEGE_SCORECARD_API_KEY')
SCORECARD_BASE_URL = os.getenv('COLLEGE_SCORECARD_BASE_URL')

# Configure Supabase
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# ------------------ College Search Endpoint ------------------
@college_routes.route('/search')
def search_colleges():
    params = {
        'api_key': SCORECARD_API_KEY,
        'per_page': '20',
    }
    if name := request.args.get('name'):
        params['school.name'] = name
    min_acceptance = request.args.get('min_acceptance')
    max_acceptance = request.args.get('max_acceptance')
    if min_acceptance and max_acceptance:
        params['admissions.admission_rate.overall__range'] = f'{min_acceptance}..{max_acceptance}'
    min_act = request.args.get('min_act')
    max_act = request.args.get('max_act')
    if min_act and max_act:
        params['admissions.act_scores.midpoint.cumulative__range'] = f'{min_act}..{max_act}'
    min_tuition_in = request.args.get('min_tuition_in')
    max_tuition_in = request.args.get('max_tuition_in')
    if min_tuition_in and max_tuition_in:
        params['cost.tuition.in_state__range'] = f'{min_tuition_in}..{max_tuition_in}'
    min_tuition_out = request.args.get('min_tuition_out')
    max_tuition_out = request.args.get('max_tuition_out')
    if min_tuition_out and max_tuition_out:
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
    if state := request.args.get('state'):
        params['school.state'] = state

    print("final params:", params)
    
    try:
        response = httpx.get(SCORECARD_BASE_URL, params=params)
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

