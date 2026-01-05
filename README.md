# Sherlock Detective

A Collaborative AI Investigation Board.

## Structure

- `backend/`: FastAPI + WebSockets
- `frontend/`: React (Vite) + React Flow

## How to Run

### Backend
1. `cd backend`
2. `python -m venv venv`
3. Activate venv:
   - Windows: `venv\Scripts\activate`
   - Unix: `source venv/bin/activate`
4. `pip install -r requirements.txt`
5. `uvicorn main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

Open [http://localhost:5173](http://localhost:5173) to view the investigation board.
