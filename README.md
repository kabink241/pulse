# PULSE — India Stock Market Media Intelligence Engine

PULSE is a real-time media intelligence engine and dashboard for Indian equity markets (NSE/BSE).

## Technical Architecture
- **Frontend**: React (Vite SPA) on port 5173 with high-contrast Bloomberg-terminal theme
- **Backend**: FastAPI on port 8000 handling CORS and SSE Streaming completions
- **Hybrid AI Engine**: 
  - Direct Anthropic Stream client: `claude-sonnet-4-20250514` with native `web_search_20250305` tool
  - Fallback/OpenRouter Stream client: `anthropic/claude-sonnet-4` with real-time parsed signal contexts extracted live from Indian financial media (Livemint, Economic Times, Moneycontrol, etc.) via backend DuckDuckGo news integrations!
- **Data Layers**: async pg (PostgreSQL) + Redis for caching and Celery tasks queue
- **Containerization**: Docker Compose configured for one-shot multi-service initialization

## Quick Start (with Docker)
Ensure Docker/Desktop makes port 5173, 8000, 6379 & 5432 clear, then:
```bash
docker compose up --build
```
- Open http://localhost:5173 for client UI dashboard
- Open http://localhost:8000/docs for Swagger backend APIs

## Manual Local Development
If running services individually:

### 1. Redis and PostgreSQL
Ensure Redis (6379) and Postgres (5432) are active locally.

### 2. Backend Scaffolding
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### 3. Frontend Scaffolding
```bash
cd frontend
npm install
npm run dev
```
