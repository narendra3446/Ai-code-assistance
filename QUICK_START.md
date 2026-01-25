# Quick Start Guide - CodeFix AI with MongoDB

## Prerequisites

- Node.js 16+ (for frontend)
- Python 3.8+ (for backend)
- MongoDB Atlas account (free tier available)

## Step 1: MongoDB Atlas Setup (5 minutes)

**Follow the detailed guide:** See `MONGODB_SETUP.md`

Quick summary:
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user (username: `codefix_user`, save your password)
4. Whitelist your IP address
5. Copy your connection string
6. Example: `mongodb+srv://codefix_user:password@cluster0.abc123.mongodb.net/codefix_ai?retryWrites=true&w=majority`

## Step 2: Configure Backend

```bash
# Navigate to backend directory
cd backend

# Copy example env file
cp .env.example .env

# Edit .env and add your MongoDB connection string
# Replace the MONGODB_URI value with your connection string from Step 1
nano .env  # or use your favorite editor
```

Your `.env` should look like:
```
MONGODB_URI=mongodb+srv://codefix_user:YOUR_PASSWORD@cluster0.abc123.mongodb.net/codefix_ai?retryWrites=true&w=majority
```

## Step 3: Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

## Step 4: Start Backend

```bash
python app.py
```

You should see:
```
Connected to MongoDB successfully!
 * Running on http://0.0.0.0:5000
```

## Step 5: Start Frontend (New Terminal)

```bash
# From project root
npm install
npm run dev
```

Frontend runs on: http://localhost:3000

## Step 6: Access the Application

Open your browser and go to: **http://localhost:3000**

### Demo Login Credentials:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**User Account:**
- Email: `user@example.com`
- Password: `password`

## Features to Test

### User Dashboard:
1. Go to Code Analysis
2. Select a language (Python, JavaScript, TypeScript, or C++)
3. Paste code with errors (or without)
4. Click "Analyze Code"
5. View corrected code and error report
6. Check your Analysis History

### Admin Dashboard:
1. Click your email → View Admin Dashboard
2. See system statistics
3. View all users and their analyses
4. Monitor system health

## Troubleshooting

### Backend won't start
```
❌ "Could not connect to MongoDB"
✓ Check .env file has correct MONGODB_URI
✓ Verify IP is whitelisted in MongoDB Atlas Network Access
✓ Check password doesn't have special characters (or URL encode them)
```

### Can't login
```
❌ "Invalid credentials"
✓ Use exact email: admin@example.com or user@example.com
✓ Use exact password from above
✓ Check backend is running (should see "Connected to MongoDB" message)
```

### Frontend can't reach backend
```
❌ "Connection error"
✓ Make sure backend is running on http://localhost:5000
✓ Check NEXT_PUBLIC_BACKEND_URL in .env.local is correct
✓ Verify firewall isn't blocking port 5000
```

## File Structure

```
project/
├── backend/
│   ├── app.py                 # Flask backend with MongoDB
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Example env file
│   └── .env                  # Your actual env (create this)
├── app/
│   ├── page.tsx              # Homepage
│   ├── dashboard/            # User dashboard
│   ├── admin/dashboard/      # Admin dashboard
│   ├── auth/                 # Auth pages
│   └── layout.tsx            # Root layout
├── components/               # React components
├── lib/                      # Utilities
├── .env.local               # Frontend env config
├── MONGODB_SETUP.md         # Detailed MongoDB guide
└── QUICK_START.md           # This file
```

## Key MongoDB Collections

**users** - Stores user accounts
```
{ email, password (bcrypt), role, created_at }
```

**analyses** - Stores code analyses
```
{ email, language, original_code, corrected_code, errors, error_count, timestamp }
```

## Development Tips

### Reset Database
1. Go to MongoDB Atlas
2. Collections → Select collection → Delete
3. Backend will recreate demo users on restart

### View Data in MongoDB
1. Go to MongoDB Atlas
2. Collections → Browse Collections
3. Select database: `codefix_ai`
4. View `users` and `analyses` collections

### Add New Demo User
Edit `backend/app.py` lines 30-37 to add more demo users

## Production Deployment

Before deploying to production:

1. **Use a paid MongoDB tier** (not free M0)
2. **Enable encryption** in MongoDB Atlas
3. **Whitelist specific IPs** (not "Allow Anywhere")
4. **Use strong passwords** and store in secure vault
5. **Enable backups** and point-in-time recovery
6. **Set up monitoring** and alerts
7. **Use environment variables** for all secrets

## Next Steps

- Customize the UI with your branding
- Add more programming languages
- Implement email verification
- Add password reset email functionality
- Set up automated backups
- Deploy to production (Vercel, Railway, etc.)

## Support

- MongoDB Docs: https://docs.mongodb.com/
- Flask Docs: https://flask.palletsprojects.com/
- Next.js Docs: https://nextjs.org/docs
- PyMongo Docs: https://pymongo.readthedocs.io/

---

**You're all set! Happy coding! 🚀**
