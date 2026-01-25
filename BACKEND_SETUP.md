# CodeFix AI - Backend Setup Guide

## Prerequisites
- Python 3.11 or higher
- pip (Python package manager)

## Quick Start

### 1. Install Dependencies
\`\`\`bash
cd backend
pip install -r requirements.txt
\`\`\`

### 2. Run the Backend Server
\`\`\`bash
python app.py
\`\`\`

The backend will start on `http://localhost:5000`

### 3. Default Credentials
- **Admin**: admin@example.com / admin123
- **User**: user@example.com / password

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/reset-password` - Reset password

### Code Analysis
- `POST /api/analyze` - Analyze code (requires token)
- `GET /api/analyses` - Get user's analyses (requires token)

### Admin Only
- `GET /api/admin/stats` - System statistics
- `GET /api/admin/users` - All users
- `GET /api/admin/analyses` - All analyses
- `GET /api/admin/health` - System health

## Supported Languages
- Python
- JavaScript
- TypeScript
- C++

## Environment Variables
Update `backend/app.py` to change:
- `SQLALCHEMY_DATABASE_URI` - Database URL
- `SECRET_KEY` - JWT secret (change in production!)

## Deployment

### Docker
\`\`\`bash
cd backend
docker build -t codefix-api .
docker run -p 5000:5000 codefix-api
\`\`\`

### Heroku
\`\`\`bash
heroku login
heroku create your-app-name
git push heroku main
\`\`\`

## Troubleshooting

### Connection Refused
- Ensure backend is running on port 5000
- Check `.env.local` has correct `NEXT_PUBLIC_BACKEND_URL`

### Database Errors
- First run creates SQLite database automatically
- Check `backend/codefix.db` exists

### CORS Issues
- CORS is enabled in Flask app
- Make sure frontend and backend URLs are correct
