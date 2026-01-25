@echo off
REM CodeFix AI - MongoDB Backend Setup for Windows

echo.
echo ==========================================
echo CodeFix AI - MongoDB Backend Setup
echo ==========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo X Python 3 is not installed. Please install Python 3.8 or higher.
    echo   Download from: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo + Python 3 found
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo + .env file created
    echo.
    echo Warning: Please edit the .env file and add your MongoDB Atlas connection string:
    echo   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/codefix_ai
    echo.
    echo   See MONGODB_SETUP.md for detailed instructions.
    pause
    exit /b 1
)

echo + .env file found with MONGODB_URI
echo.

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

if errorlevel 1 (
    echo X Failed to install dependencies
    pause
    exit /b 1
)

echo + Dependencies installed successfully
echo.
echo ==========================================
echo Setup completed successfully!
echo ==========================================
echo.
echo To start the backend, run:
echo   python app.py
echo.
echo The backend will start on http://localhost:5000
echo Demo accounts:
echo   Admin: admin@example.com / admin123
echo   User: user@example.com / password
echo.
pause
