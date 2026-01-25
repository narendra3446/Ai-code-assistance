#!/usr/bin/env python3
"""
Admin Credentials Reset Script
Run this to update admin email and password without changing the main code
"""

import os
from dotenv import load_dotenv
from pymongo import MongoClient
import bcrypt
from datetime import datetime

load_dotenv()

# MongoDB Connection
MONGODB_URI = os.getenv('MONGODB_URI')
if not MONGODB_URI:
    print("ERROR: MONGODB_URI not set in .env file")
    exit(1)

try:
    client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=5000)
    db = client['codefix_ai']
    users_collection = db['users']
    print("✓ Connected to MongoDB")
except Exception as e:
    print(f"✗ MongoDB connection failed: {e}")
    exit(1)

# Get new credentials from user
print("\n" + "="*50)
print("ADMIN CREDENTIALS RESET")
print("="*50)

new_email = input("\nEnter new admin email (or press Enter to skip): ").strip()
new_password = input("Enter new admin password (or press Enter to skip): ").strip()

if not new_email and not new_password:
    print("No changes made.")
    exit(0)

try:
    # Find existing admin
    admin = users_collection.find_one({'role': 'admin'})
    
    if not admin:
        print("✗ No admin user found in database")
        exit(1)
    
    # Prepare update data
    update_data = {}
    
    if new_email:
        # Check if email already exists
        existing = users_collection.find_one({'email': new_email, '_id': {'$ne': admin['_id']}})
        if existing:
            print(f"✗ Email {new_email} already exists")
            exit(1)
        update_data['email'] = new_email
    
    if new_password:
        hashed = bcrypt.hashpw(new_password.encode(), bcrypt.gensalt())
        update_data['password'] = hashed
    
    # Update admin user
    result = users_collection.update_one(
        {'_id': admin['_id']},
        {'$set': update_data}
    )
    
    if result.modified_count > 0:
        print("\n" + "="*50)
        print("✓ ADMIN CREDENTIALS UPDATED SUCCESSFULLY")
        print("="*50)
        if new_email:
            print(f"Email: {new_email}")
        if new_password:
            print(f"Password: {new_password}")
        print("\nYou can now log in with these credentials.")
        print("="*50 + "\n")
    else:
        print("✗ Failed to update admin credentials")
        exit(1)

except Exception as e:
    print(f"✗ Error: {e}")
    exit(1)
