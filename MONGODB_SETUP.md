# MongoDB Atlas Setup Guide

This application now uses MongoDB for persistent data storage. Follow these steps to connect your MongoDB Atlas cluster.

## Step 1: Create MongoDB Atlas Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" or "Start Free"
3. Create a new account or log in
4. Accept the terms and create an organization (you can name it anything)

## Step 2: Create a Cluster

1. Click "Create" to create a new project
2. Select "Build a Database"
3. Choose the **Free** tier (M0 Sandbox)
4. Select your region (choose the one closest to you)
5. Click "Create Cluster" (this may take a few minutes)

## Step 3: Create a Database User

1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Set Username: `codefix_user`
5. Set Password: Create a strong password (save it!)
6. Click "Add User"

## Step 4: Whitelist Your IP Address

1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP address
4. Click "Confirm"

## Step 5: Get Your Connection String

1. Go back to "Databases" 
2. Click "Connect" on your cluster
3. Select "Drivers"
4. Choose "Python" and version "4.0 or later"
5. Copy the connection string
6. It will look like: `mongodb+srv://codefix_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

## Step 6: Configure Your Backend

### Option A: Using Environment Variables (Recommended)

1. Create a `.env` file in the `backend` directory:
```bash
cd backend
cp .env.example .env
```

2. Edit `.env` and replace the connection string:
```
MONGODB_URI=mongodb+srv://codefix_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/codefix_ai?retryWrites=true&w=majority
```

**Important:** Replace `YOUR_PASSWORD` with the actual password you created for the database user.

### Option B: Direct Configuration (Not Recommended)

Edit `backend/app.py` line 20 and replace the MONGODB_URI directly (not secure).

## Step 7: Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

## Step 8: Start the Backend

```bash
python app.py
```

You should see:
```
Connected to MongoDB successfully!
```

## Step 9: Test the Connection

The application will automatically create:
- `codefix_ai` database
- `users` collection (with demo users)
- `analyses` collection (for code analyses)

Demo credentials:
- **Admin**: admin@example.com / admin123
- **User**: user@example.com / password

## Troubleshooting

### "Cannot connect to MongoDB"
- Check your connection string is correct
- Verify your IP address is whitelisted in Network Access
- Ensure the password is correct (special characters need URL encoding)
- Test connection: `mongosh "your_connection_string"`

### "Access denied"
- Verify database user credentials
- Check that the user has the correct permissions
- Try resetting the password in Database Access

### Collections not created
- Check that MongoDB has at least 1 document (demo users are auto-created)
- If needed, manually create collections through MongoDB Atlas UI

### Connection timeout
- Check your internet connection
- Verify firewall isn't blocking MongoDB connections
- Try connecting from a different network

## Production Deployment

For production, use a paid MongoDB Atlas tier with:
- Dedicated cluster
- Backups enabled
- SSL/TLS encryption
- IP whitelist with specific addresses
- Strong passwords stored in secure env vars

## Database Schema

### Users Collection
```json
{
  "_id": ObjectId,
  "email": "user@example.com",
  "password": "bcrypt_hashed_password",
  "role": "user" or "admin",
  "created_at": ISODate,
  "updated_at": ISODate
}
```

### Analyses Collection
```json
{
  "_id": ObjectId,
  "email": "user@example.com",
  "language": "python|javascript|typescript|c++",
  "original_code": "code string",
  "corrected_code": "corrected code string",
  "errors": ["error1", "error2"],
  "error_count": 2,
  "timestamp": ISODate,
  "status": "completed"
}
```

## Next Steps

1. Start the backend: `python app.py`
2. Start the frontend: `npm run dev`
3. Access the app at `http://localhost:3000`
4. Login with demo credentials
5. Test code analysis feature

## Need Help?

- MongoDB Documentation: https://docs.mongodb.com/
- Atlas Documentation: https://docs.atlas.mongodb.com/
- PyMongo Documentation: https://pymongo.readthedocs.io/
