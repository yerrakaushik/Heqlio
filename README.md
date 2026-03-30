# HeartGuard

AI-powered elderly cardiac monitoring system designed for Indian families.

## Tech Stack
- **Mobile Frontend:** React Native + Expo (JSX only)
- **Backend:** Python + FastAPI
- **Database:** Supabase (PostgreSQL + Realtime + Auth)
- **AI Agent:** Python-based healthcare-only AI agent (LangChain)

## Setup Instructions

### 1. Supabase Setup
1. Create a new Supabase project.
2. Run the SQL scripts in the `supabase/` folder in this order:
   - `schema.sql`
   - `seed_mock_data.sql`
   - `rls_policies.sql`
3. Copy your Supabase URL and Anon Key.

### 2. Backend Setup
1. Navigate to the `backend/` folder.
2. Create a virtual environment: `python -m venv venv`
3. Activate it: `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Copy `.env.example` to `.env` and fill in your keys (Supabase, OpenAI, Twilio).
6. Run the server: `uvicorn main:app --reload`

### 3. Mobile App Setup
1. Navigate to the `mobile/` folder.
2. Install dependencies: `npm install`
3. Update `src/services/supabaseClient.js` with your Supabase URL and Anon Key.
4. Update `src/services/api.js` with your backend URL (use local IP if testing on a physical device).
5. Start Expo: `npx expo start`
6. Scan the QR code with the Expo Go app on your phone.

## Features
- Live heart rate monitoring via WebSocket/Supabase Realtime
- Fall detection emergency cascade (DB log -> alert -> push -> SMS -> map)
- Healthcare-only AI Assistant with strict guardrails
- Silent mode support
