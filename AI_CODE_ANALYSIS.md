# AI-Powered Code Analysis Setup Guide

Your CodeFix AI application now uses Claude AI to provide comprehensive code analysis and correction for all types of errors!

## What's New

✅ **AI-Powered Error Detection** - Claude AI analyzes code for:
- Syntax errors
- Logic errors  
- Best practice violations
- Type safety issues
- Performance problems
- Security vulnerabilities
- Code style issues

✅ **Intelligent Code Correction** - AI automatically fixes errors and provides:
- Corrected, error-free code
- Explanation of fixes applied
- Best practice recommendations

✅ **Multi-Language Support** - Python, JavaScript, TypeScript, C++

## Setup Steps

### 1. Get Claude API Key

1. Go to [Anthropic Console](https://console.anthropic.com)
2. Sign up or log in
3. Navigate to **API Keys**
4. Click **Create Key**
5. Copy your API key

### 2. Update Environment Variables

Open `/backend/.env` and update:

```bash
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/codefix_ai?retryWrites=true&w=majority
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 4. Run the Backend

```bash
python app.py
```

You should see:
```
Connected to MongoDB successfully!
 * Running on http://localhost:5000
```

### 5. Start Frontend (in another terminal)

```bash
npm run dev
```

Visit `http://localhost:3000`

## How It Works

### Error Analysis Flow

1. User submits code in the dashboard
2. Backend sends code to Claude AI
3. Claude analyzes code for **all types of errors**:
   - Reads code structure and syntax
   - Identifies logical issues
   - Checks for common mistakes
   - Validates best practices
4. Returns detailed error report with:
   - Line numbers
   - Error severity (Critical, Major, Minor, Warning)
   - Clear explanation of each issue
5. AI corrects the code automatically
6. User sees:
   - List of all errors found
   - Fully corrected code
   - Analysis summary

### Example Analysis

**Input Code (Python):**
```python
def calculate(x)
    y = x * 2
    return y
```

**AI Analysis Output:**
- Line 1: [Critical] Missing colon after function definition
- Line 2: [Minor] Consider adding type hints

**Corrected Code:**
```python
def calculate(x: int) -> int:
    y = x * 2
    return y
```

## Demo Credentials

- **User**: user@example.com / password
- **Admin**: admin@example.com / admin123

## Troubleshooting

### "Database not connected"
- Check MongoDB connection string in `.env`
- Ensure MongoDB Atlas cluster is accessible

### "ANTHROPIC_API_KEY not found"
- Verify `.env` file has valid API key
- Key must start with `sk-ant-`
- Check Anthropic console for API key limit status

### Code analysis returns generic messages
- May indicate API rate limiting
- Check Anthropic account usage
- Verify API key has sufficient credits

### Slow responses
- First request may take 10-15 seconds (model warm-up)
- Subsequent requests should be faster
- Very large code files may take longer

## API Endpoints

### POST `/api/analyze-code`

Analyze code and get corrections.

**Request:**
```json
{
  "code": "def hello()\n    print('world')",
  "language": "python",
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "errors": [
    "Line 1: [Critical] Missing ':' after function definition - Function definitions must end with a colon"
  ],
  "error_count": 1,
  "corrected_code": "def hello():\n    print('world')",
  "summary": "Found 1 critical error that prevents execution",
  "status": "completed"
}
```

## Cost Estimation

Using Claude 3.5 Sonnet (as of 2024):
- **Input**: $3 per 1M tokens
- **Output**: $15 per 1M tokens

Average code analysis:
- ~500 tokens per analysis
- ~$0.001 per analysis

Free tier: 100K tokens/month

## Features

- ✅ All programming languages (Python, JS, TS, C++)
- ✅ Real-time error detection
- ✅ Automatic code correction
- ✅ Multiple severity levels
- ✅ Historical analysis tracking
- ✅ Admin dashboard
- ✅ User statistics
- ✅ MongoDB persistence

## Next Steps

1. Start using the dashboard to analyze code
2. Monitor error patterns in admin dashboard
3. Adjust API rate limits as needed
4. Consider implementing caching for common errors

## Support

For issues with Claude API:
- Check [Anthropic Documentation](https://docs.anthropic.com)
- Visit [Anthropic Discord](https://discord.gg/anthropic)

For MongoDB issues:
- Check [MongoDB Atlas Documentation](https://docs.mongodb.com/atlas)

## Advanced Configuration

### Use OpenAI Instead of Claude

1. Update `app.py`:
```python
import openai

def analyze_code_with_ai(code, language):
    if ai_client is None:
        return analyze_code_basic(code, language), "No API key"
    
    response = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )
    # ... rest of implementation
```

2. Update `.env`:
```
OPENAI_API_KEY=sk-...
```

### Rate Limiting

Add to `app.py`:
```python
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

limiter = Limiter(
    app=app,
    key_func=get_remote_address,
    default_limits=["200 per day", "50 per hour"]
)

@limiter.limit("10 per hour")
@app.route('/api/analyze-code', methods=['POST'])
def analyze_code_endpoint():
    # ...
```

---

**Happy Code Analyzing! 🚀**
