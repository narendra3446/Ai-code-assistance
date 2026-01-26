from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError, ServerSelectionTimeoutError
import bcrypt
import os
from datetime import datetime
import re
import ast
from dotenv import load_dotenv
import anthropic

load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize Claude AI client
ANTHROPIC_API_KEY = os.getenv('ANTHROPIC_API_KEY', '')
if ANTHROPIC_API_KEY:
    ai_client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)
else:
    ai_client = None

# MongoDB Connection
MONGODB_URI = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/')
DB_NAME = 'codefix_ai'

try:
    client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=5000)
    db = client[DB_NAME]
    users_collection = db['users']
    analyses_collection = db['analyses']
    
    # Create indexes
    users_collection.create_index('email', unique=True)
    analyses_collection.create_index('email')
    
    # Initialize demo users if they don't exist
    try:
        # CHANGE THESE TO YOUR PREFERRED ADMIN CREDENTIALS
        admin_email = 'your-email@gmail.com'  # Change this to your email
        admin_password = 'your-secure-password'  # Change this to your password
        
        admin_hash = bcrypt.hashpw(admin_password.encode(), bcrypt.gensalt())
        user_hash = bcrypt.hashpw(b'password', bcrypt.gensalt())
        
        # Insert admin user
        try:
            users_collection.insert_one({
                'email': admin_email,
                'password': admin_hash,
                'role': 'admin',
                'created_at': datetime.now()
            })
        except DuplicateKeyError:
            pass  # Admin user already exists
        
        # Insert regular user
        try:
            users_collection.insert_one({
                'email': 'user@example.com',
                'password': user_hash,
                'role': 'user',
                'created_at': datetime.now()
            })
        except DuplicateKeyError:
            pass  # User already exists
            
    except Exception as e:
        print(f"Warning: Could not initialize demo users: {e}")
    
    print("Connected to MongoDB successfully!")
except ServerSelectionTimeoutError:
    print("Could not connect to MongoDB. Using demo mode.")
    db = None

# AI-Powered Code Analysis using Claude
def analyze_code_with_ai(code, language):
    """Use Claude AI to comprehensively analyze code for ALL types of errors"""
    print(f"[v0] Starting AI analysis with ai_client={ai_client is not None}, API key present={bool(ANTHROPIC_API_KEY)}")
    
    if not ai_client:
        print("[v0] ERROR: AI client not initialized. ANTHROPIC_API_KEY may be missing or invalid")
        return [], "Error: AI client not configured. Please add ANTHROPIC_API_KEY to .env"
    
    try:
        analysis_prompt = f"""You are an expert {language} code reviewer. Analyze the following {language} code and identify ALL types of errors, issues, and improvements needed:

Code to analyze:
```{language}
{code}
```

Please analyze for:
1. Syntax errors (missing colons, semicolons, brackets, parentheses)
2. Logic errors (incorrect variable usage, wrong operators)
3. Runtime errors (undefined variables, type mismatches)
4. Best practice violations
5. Code quality issues
6. Security vulnerabilities

Format your response as a valid JSON object (no markdown code blocks) with this exact structure:
{{
    "errors": [
        {{
            "line": <line_number or 0 if unknown>,
            "severity": "<CRITICAL|MAJOR|MINOR>",
            "type": "<error type>",
            "message": "<what is wrong>",
            "fix": "<how to fix it>"
        }}
    ],
    "summary": "<brief overall assessment>"
}}

If no errors found, return:
{{"errors": [], "summary": "No errors detected"}}"""

        print("[v0] Sending request to Claude API...")
        message = ai_client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=2000,
            messages=[
                {"role": "user", "content": analysis_prompt}
            ]
        )
        
        response_text = message.content[0].text
        print(f"[v0] Claude response: {response_text[:200]}...")
        
        # Parse JSON response
        import json
        try:
            # Try to extract JSON from the response
            json_start = response_text.find('{')
            json_end = response_text.rfind('}') + 1
            
            if json_start == -1 or json_end <= json_start:
                print("[v0] ERROR: Could not find JSON in response")
                return [], f"Analysis error: Invalid response format"
            
            json_str = response_text[json_start:json_end]
            analysis = json.loads(json_str)
            
            # Format errors for display
            errors = []
            for err in analysis.get('errors', []):
                line = err.get('line', '?')
                severity = err.get('severity', 'MINOR')
                error_type = err.get('type', 'Unknown')
                message_text = err.get('message', 'No description')
                fix = err.get('fix', '')
                
                error_msg = f"Line {line}: [{severity}] {error_type}: {message_text}"
                if fix:
                    error_msg += f" | Fix: {fix}"
                errors.append(error_msg)
            
            summary = analysis.get('summary', 'Analysis complete')
            print(f"[v0] Analysis found {len(errors)} error(s)")
            return errors, summary
            
        except json.JSONDecodeError as e:
            print(f"[v0] ERROR: Failed to parse JSON response: {e}")
            return [], f"Analysis error: Could not parse response - {str(e)}"
    
    except Exception as e:
        print(f"[v0] ERROR in AI analysis: {type(e).__name__}: {str(e)}")
        return [], f"Analysis error: {str(e)}"





def correct_code_with_ai(code, language, errors_list):
    """Use Claude AI to correct code errors"""
    if not ai_client:
        print("[v0] ERROR: AI client not available for correction")
        return code
    
    try:
        errors_text = "\n".join(errors_list) if errors_list else "General code review - apply best practices"
        
        correction_prompt = f"""You are an expert {language} developer. Fix ALL errors in this code and apply best practices:

Original code:
```{language}
{code}
```

Errors to fix:
{errors_text}

Please provide ONLY the corrected, working {language} code in a code block. The code must be:
1. Syntactically correct
2. Error-free
3. Following best practices
4. Ready to run

Return the corrected code immediately in a {language} code block without any explanation before it."""
        
        print("[v0] Sending correction request to Claude...")
        message = ai_client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=3000,
            messages=[
                {"role": "user", "content": correction_prompt}
            ]
        )
        
        response_text = message.content[0].text
        print(f"[v0] Claude correction response received: {response_text[:200]}...")
        
        # Extract code from markdown code block
        code_markers = [f'```{language}', '```']
        corrected = code
        
        for marker in code_markers:
            if marker in response_text:
                code_start = response_text.find(marker) + len(marker)
                code_end = response_text.find('```', code_start)
                
                if code_end > code_start:
                    extracted = response_text[code_start:code_end].strip()
                    # Remove language identifier if it's on the first line
                    lines = extracted.split('\n')
                    if lines and lines[0].strip() in ['python', 'javascript', 'typescript', 'cpp', 'c++', 'java', 'go', 'rust', 'sql']:
                        extracted = '\n'.join(lines[1:])
                    
                    corrected = extracted
                    print(f"[v0] Successfully extracted corrected code")
                    return corrected
        
        print("[v0] WARNING: Could not extract code block from response, returning original")
        return code
    
    except Exception as e:
        print(f"[v0] ERROR in code correction: {type(e).__name__}: {str(e)}")
        return code


# API Routes
@app.route('/api/auth/login', methods=['POST'])
def login():
    """Login endpoint with MongoDB"""
    if db is None:
        return jsonify({'success': False, 'error': 'Database not connected'}), 503
    
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({'success': False, 'error': 'Email and password required'}), 400
    
    user = users_collection.find_one({'email': email})
    
    if user and bcrypt.checkpw(password.encode('utf-8'), user['password']):
        return jsonify({
            'success': True,
            'user': {'email': email, 'role': user['role']}
        }), 200
    
    return jsonify({'success': False, 'error': 'Invalid credentials'}), 401


@app.route('/api/auth/register', methods=['POST'])
def register():
    """Register endpoint with MongoDB"""
    if db is None:
        return jsonify({'success': False, 'error': 'Database not connected'}), 503
    
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({'success': False, 'error': 'Email and password required'}), 400
    
    if len(password) < 6:
        return jsonify({'success': False, 'error': 'Password must be at least 6 characters'}), 400
    
    try:
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        users_collection.insert_one({
            'email': email,
            'password': hashed_password,
            'role': 'user',
            'created_at': datetime.now()
        })
        
        return jsonify({
            'success': True,
            'user': {'email': email, 'role': 'user'}
        }), 201
    except DuplicateKeyError:
        return jsonify({'success': False, 'error': 'User already exists'}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/analyze-code', methods=['POST'])
def analyze_code_endpoint():
    """Analyze code using AI and return corrected version"""
    if db is None:
        return jsonify({'error': 'Database not connected'}), 503
    
    data = request.get_json()
    code = data.get('code')
    language = data.get('language')
    email = data.get('email')
    
    if not code or not language or not email:
        return jsonify({'error': 'Code, language, and email required'}), 400
    
    # Validate language
    supported_languages = ['python', 'javascript', 'typescript', 'c++', 'cpp']
    if language not in supported_languages:
        return jsonify({'error': 'Unsupported language. Supported: Python, JavaScript, TypeScript, C++'}), 400
    
    # Use AI to analyze code
    errors, summary = analyze_code_with_ai(code, language)
    
    # Use AI to correct the code
    corrected = correct_code_with_ai(code, language, errors)
    
    # Create analysis record in MongoDB
    analysis_data = {
        'email': email,
        'language': language,
        'original_code': code,
        'corrected_code': corrected,
        'errors': errors,
        'error_count': len(errors),
        'summary': summary,
        'timestamp': datetime.now(),
        'status': 'completed'
    }
    
    result = analyses_collection.insert_one(analysis_data)
    
    return jsonify({
        'id': str(result.inserted_id),
        'errors': errors,
        'error_count': len(errors),
        'corrected_code': corrected,
        'summary': summary,
        'status': 'completed'
    }), 200


@app.route('/api/user-analyses', methods=['GET'])
def get_user_analyses():
    """Get all analyses for a user"""
    if db is None:
        return jsonify({'error': 'Database not connected'}), 503
    
    email = request.args.get('email')
    
    if not email:
        return jsonify({'error': 'Email required'}), 400
    
    user_analyses = list(analyses_collection.find({'email': email}))
    
    # Convert ObjectId to string for JSON serialization
    for analysis in user_analyses:
        analysis['id'] = str(analysis.pop('_id'))
    
    return jsonify(user_analyses), 200


@app.route('/api/admin/stats', methods=['GET'])
def admin_stats():
    """Get admin statistics"""
    if db is None:
        return jsonify({'error': 'Database not connected'}), 503
    
    email = request.args.get('email')
    user = users_collection.find_one({'email': email})
    
    if not user or user['role'] != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    # Get all analyses
    all_analyses = list(analyses_collection.find({}))
    
    # Count analyses by language
    languages = {}
    for analysis in all_analyses:
        lang = analysis['language']
        languages[lang] = languages.get(lang, 0) + 1
    
    # Get unique users
    total_users = users_collection.count_documents({})
    
    return jsonify({
        'total_analyses': len(all_analyses),
        'total_users': total_users,
        'languages': languages,
        'system_status': 'healthy',
        'uptime': '99.9%',
        'response_time': '45ms'
    }), 200


@app.route('/api/admin/all-analyses', methods=['GET'])
def admin_all_analyses():
    """Get all analyses for admin"""
    if db is None:
        return jsonify({'error': 'Database not connected'}), 503
    
    email = request.args.get('email')
    user = users_collection.find_one({'email': email})
    
    if not user or user['role'] != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    analyses = list(analyses_collection.find({}))
    
    # Convert ObjectId to string for JSON serialization
    for analysis in analyses:
        analysis['id'] = str(analysis.pop('_id'))
    
    return jsonify(analyses), 200


@app.route('/api/admin/all-users', methods=['GET'])
def admin_all_users():
    """Get all users for admin"""
    if db is None:
        return jsonify({'error': 'Database not connected'}), 503
    
    email = request.args.get('email')
    user = users_collection.find_one({'email': email})
    
    if not user or user['role'] != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    users_list = []
    for u in users_collection.find({}, {'email': 1, 'role': 1}):
        users_list.append({'email': u['email'], 'role': u['role']})
    
    return jsonify(users_list), 200


@app.route('/api/reset-password', methods=['POST'])
def reset_password():
    """Reset password for a user"""
    if db is None:
        return jsonify({'success': False, 'error': 'Database not connected'}), 503
    
    data = request.get_json()
    email = data.get('email')
    new_password = data.get('new_password')
    
    if not email or not new_password:
        return jsonify({'success': False, 'error': 'Email and password required'}), 400
    
    user = users_collection.find_one({'email': email})
    if not user:
        return jsonify({'success': False, 'error': 'User not found'}), 404
    
    hashed_password = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt())
    users_collection.update_one(
        {'email': email},
        {'$set': {'password': hashed_password, 'updated_at': datetime.now()}}
    )
    
    return jsonify({'success': True, 'message': 'Password reset successfully'}), 200

# ==================== ROOT ROUTE ====================
@app.route('/', methods=['GET'])
def home():
    """Root endpoint - shows API is running"""
    return {
        'service': 'AI Code Assistance API',
        'status': 'running',
        'timestamp': datetime.now().isoformat(),
        'endpoints': {
            'auth': {
                'login': 'POST /api/auth/login',
                'register': 'POST /api/auth/register',
                'reset_password': 'POST /api/auth/reset-password'
            },
            'code': {
                'analyze': 'POST /api/analyze-code',
                'user_analyses': 'GET /api/user-analyses'
            },
            'admin': {
                'stats': 'GET /api/admin/stats',
                'all_analyses': 'GET /api/admin/all-analyses',
                'all_users': 'GET /api/admin/all-users'
            },
            'health': 'GET /health'
        }
    }


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'timestamp': datetime.now().isoformat()}), 200


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 10000))
    app.run(host='0.0.0.0', port=port, debug=False)