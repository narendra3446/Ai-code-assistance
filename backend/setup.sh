#!/bin/bash

echo "=========================================="
echo "CodeFix AI - MongoDB Backend Setup"
echo "=========================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

echo "✓ Python 3 found"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "✓ .env file created"
    echo ""
    echo "⚠️  Please edit the .env file and add your MongoDB Atlas connection string:"
    echo "   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/codefix_ai"
    echo ""
    echo "   See MONGODB_SETUP.md for detailed instructions."
    exit 1
fi

# Check if .env has a valid MongoDB URI
if ! grep -q "MONGODB_URI=" .env; then
    echo "❌ MONGODB_URI not found in .env file"
    exit 1
fi

echo "✓ .env file found with MONGODB_URI"
echo ""

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "=========================================="
echo "Setup completed successfully!"
echo "=========================================="
echo ""
echo "To start the backend, run:"
echo "  python app.py"
echo ""
echo "The backend will start on http://localhost:5000"
echo "Demo accounts:"
echo "  Admin: admin@example.com / admin123"
echo "  User: user@example.com / password"
echo ""
