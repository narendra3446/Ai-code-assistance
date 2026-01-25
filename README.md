# AI Code Assistant - Intelligent Code Analysis & Correction

A powerful web application that uses Claude AI to analyze code for errors, security vulnerabilities, and best practice violations, then automatically generates corrected, production-ready code.

## Features

- **AI-Powered Code Analysis**: Uses Claude AI to detect all types of errors
  - Syntax errors
  - Logic errors
  - Runtime errors
  - Security vulnerabilities
  - Best practice violations
  - Code quality issues

- **Intelligent Code Correction**: Automatically fixes identified errors and improves code quality

- **Multi-Language Support**: Python, JavaScript, TypeScript, C++

- **User Authentication**: Secure login with bcrypt password hashing

- **Analysis History**: Save and view all previous code analyses

- **Admin Dashboard**: View system statistics and all user analyses

- **Role-Based Access**: Admin and User roles with different permissions

- **MongoDB Integration**: Persistent data storage for users and analyses

## Tech Stack

### Backend
- **Framework**: Flask (Python)
- **Database**: MongoDB
- **AI**: Anthropic Claude API
- **Authentication**: JWT + bcrypt
- **CORS**: Flask-CORS for cross-origin requests

### Frontend
- **Framework**: Next.js (React)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Language**: TypeScript

## Project Structure

```
.
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── requirements.txt        # Python dependencies
│   ├── .env                    # Environment variables (create this)
│   ├── .env.example            # Example environment variables
│   ├── reset_admin.py          # Admin credentials reset script
│   ├── setup.sh                # Linux/Mac setup script
│   └── setup.bat               # Windows setup script
├── app/
│   ├── page.tsx               # Home page
│   ├── layout.tsx             # Root layout
│   └── api/                   # API routes
├── components/                # React components
├── public/                    # Static assets
└── README.md                  # This file
```

## Installation

### Prerequisites
- Node.js 18+ (for frontend)
- Python 3.8+ (for backend)
- MongoDB Atlas account (free at https://www.mongodb.com/cloud/atlas)
- Anthropic API key (free at https://console.anthropic.com)

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Set up Python environment**
   ```bash
   cd backend
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and fill in:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/codefix_ai
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```

5. **Run the backend**
   ```bash
   python app.py
   ```
   
   Backend runs on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```
   
   Frontend runs on `http://localhost:3000`

## Configuration

### MongoDB Setup
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/`
4. Add to `.env` as `MONGODB_URI`

### Anthropic API Key
1. Visit https://console.anthropic.com/account/keys
2. Create new API key
3. Add to `.env` as `ANTHROPIC_API_KEY`
4. Free tier: 100K tokens/month (~200 code analyses)

## Admin Setup

### Change Admin Credentials

**Option 1: Edit Code**
1. Open `/backend/app.py` (lines 41-45)
2. Change `admin_email` and `admin_password`
3. Delete old admin from MongoDB
4. Restart backend

**Option 2: Use Reset Script (Recommended)**
```bash
cd backend
python reset_admin.py
```
Follow the prompts to set new email and password.

**Default Admin Credentials** (before changing):
- Email: `admin@example.com`
- Password: `admin123`

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user

### Code Analysis
- `POST /api/analyze-code` - Analyze code for errors
  - Body: `{ code: string, language: string, email: string }`
  - Returns: Errors, corrected code, and analysis summary

### User Dashboard
- `GET /api/user-analyses` - Get user's analysis history
- `GET /api/analyze-code/<id>` - Get specific analysis

### Admin
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/all-analyses` - Get all analyses
- `GET /api/admin/all-users` - Get all users
- `POST /api/reset-password` - Reset user password

## Usage

1. **Sign Up**: Create a new account
2. **Login**: Enter email and password
3. **Upload Code**: Paste your code in the editor
4. **Select Language**: Choose Python, JavaScript, TypeScript, or C++
5. **Analyze**: Click "Analyze Code"
6. **Review Results**:
   - Error Analysis: See all detected issues with severity levels
   - Corrected Code: Get AI-fixed, production-ready code
   - Summary: Understand what was fixed
7. **Copy or Save**: Copy corrected code or save analysis to history

## Supported Languages

| Language | Status | Features |
|----------|--------|----------|
| Python | ✅ Full | All error types detected and fixed |
| JavaScript | ✅ Full | All error types detected and fixed |
| TypeScript | ✅ Full | All error types detected and fixed |
| C++ | ✅ Full | All error types detected and fixed |

## Error Severity Levels

- **CRITICAL**: Code won't run (syntax errors, missing brackets)
- **MAJOR**: Code may fail at runtime (missing imports, undefined variables)
- **MINOR**: Code quality issues (naming conventions, best practices)

## Security

- **Password Hashing**: bcrypt with salt
- **JWT Tokens**: Secure session management
- **Input Validation**: All inputs sanitized
- **CORS**: Configured for development/production
- **Environment Variables**: Sensitive data never in code

## Troubleshooting

### Backend won't start
- Check if MongoDB URI is correct
- Verify ANTHROPIC_API_KEY is set
- Ensure port 5000 is not in use
- Run `pip install -r requirements.txt` again

### AI analysis not working
- Verify `ANTHROPIC_API_KEY` is valid
- Check Claude API quota at https://console.anthropic.com
- Look for error messages in console logs
- Check database connection

### Frontend won't load
- Clear browser cache
- Check if backend is running on port 5000
- Verify Next.js dev server is running
- Check for CORS errors in console

## Performance

- **Analysis Time**: 3-10 seconds (depends on code length)
- **API Calls**: ~1 per analysis
- **Cost**: ~$0.001 per analysis with Claude
- **Free Tier**: 100K tokens/month ≈ 200 analyses

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

- [ ] Support for more languages (Java, Go, Rust, etc.)
- [ ] Real-time collaborative analysis
- [ ] Code refactoring suggestions
- [ ] Performance optimization tips
- [ ] Custom rule sets for organizations
- [ ] API rate limiting
- [ ] Advanced analytics dashboard

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions:
1. Check existing issues on GitHub
2. Create a new GitHub issue with details
3. Include error messages and steps to reproduce

## Acknowledgments

- Anthropic for Claude AI API
- MongoDB for database service
- Next.js and React communities
- shadcn/ui for beautiful components

## Disclaimer

This tool is designed to assist in code analysis and correction. While it aims to be accurate, always review the suggestions and corrected code carefully before using in production. The AI may not catch all errors or edge cases.

---

**Made with ❤️ for developers**

For more information, visit the project repository or contact the maintainers.
