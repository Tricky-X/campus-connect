# CampusConnect frontend

React + Vite frontend for the CampusConnect FastAPI backend.

## Run locally

1. Start the API from the `backend` directory with `uvicorn app.main:app --reload`.
2. In this directory, run `npm install` once and then `npm run dev`.
3. Open the Vite URL shown in the terminal. The development server proxies `/api` to `http://127.0.0.1:8000`.

The app uses the backend's seeded student ID by default. Set `VITE_API_BASE_URL`, `VITE_USER_ID`, or `VITE_USER_EMAIL` in a local `.env` file to override the defaults. Do not put secret keys in frontend environment variables.
