# API Demo Configuration Walkthrough

This project contains a custom FastAPI backend and a Vanilla JS frontend application using Vite.

## Development Summary

**Backend:**
- Created a `uv` project with the dependencies `fastapi`, `uvicorn`, and `python-multipart`.
- Implemented a `POST /submit` endpoint in `main.py` that parses the form response fields using `fastapi.Form`, prints them nicely to the terminal, and responds with a JSON success payload.
- Added FastAPI CORS Middleware to allow requests from any local frontend. 

**Frontend:**
- Developed a `.html` form featuring a modern _glassmorphism_ styling layout with deep background gradients and custom inputs (Vanilla CSS).
- Added an async `fetch` request using browser `FormData` logic inside `main.js` to dispatch to the backend safely. It also contains loading state UI improvements (spinners, disabling buttons during flight).
- The project is packaged and runs smoothly natively under the Vite dev server toolchain.

## How to Test

You can run both concurrently on your local machine.

### 1. Launch the Backend Server
Open a terminal, activate your python environment (uv manages this for you), and run the API server.
```bash
cd backend
uv run uvicorn main:app --reload
```
Keep this window accessible.

### 2. Launch the Frontend Application
Open another terminal:
```bash
cd frontend
# Ensure it's installed (if not already)
npm install 
# Start the dev server
npm run dev
```

Open the default localhost URL provided by Vite (e.g., `http://localhost:5173`) in your browser. Fill up the name, email, and message inputs and hit Submit! You should immediately see the output generated in your Python Backend terminal view!
