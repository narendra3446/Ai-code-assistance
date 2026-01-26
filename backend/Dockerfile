FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .

# Use PORT from environment (Render provides PORT=10000)
ENV PORT=10000
EXPOSE $PORT

# Use the PORT environment variable
CMD ["gunicorn", "--bind", "0.0.0.0:${PORT}", "--workers", "4", "app:app"]