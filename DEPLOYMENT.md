# Deployment Guide

This guide details how to securely deploy CampusFlow AI to modern cloud platforms for your hackathon presentation.

## Frontend Deployment (Vercel)

Vercel is highly recommended for deploying the React frontend due to its zero-configuration setup for Vite.

### Steps
1. Push your code to a GitHub repository.
2. Log into [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. **Configure Project Settings**:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. **Environment Variables**:
   - Add `VITE_API_URL` and set it to your production backend URL (e.g., `https://campusflow-api.onrender.com/api/v1`).
6. Click **Deploy**.

---

## Backend Deployment (Render or Railway)

Render and Railway offer seamless Python/FastAPI deployments.

### Render Configuration
1. Log into [Render](https://render.com) and click **New Web Service**.
2. Connect your GitHub repository.
3. **Configure Settings**:
   - **Root Directory**: `backend`
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. **Environment Variables**:
   - `GEMINI_API_KEY`: Your Google Gemini API Key.
   - `ALLOWED_ORIGINS`: Your Vercel frontend URL (e.g., `https://campusflow-frontend.vercel.app`).
   - `ENVIRONMENT`: `production`
5. Click **Create Web Service**.

### Railway Configuration
1. Log into [Railway](https://railway.app) and click **New Project** -> **Deploy from GitHub repo**.
2. Railway will automatically detect the Python environment.
3. Navigate to the **Variables** tab and add:
   - `GEMINI_API_KEY`: Your key.
   - `ALLOWED_ORIGINS`: Your Vercel URL.
   - `PORT`: `8000` (or leave default and update your start command).
4. Navigate to **Settings** -> **Deploy**:
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Railway will automatically build and deploy your service.

## Verification
1. Open your Vercel frontend URL.
2. Navigate to the Dashboard.
3. Ensure the active incidents load successfully (this confirms CORS and API connectivity are fully functional).
