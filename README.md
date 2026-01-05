# Sherlock Detective 🕵️‍♂️

**A Collaborative AI Investigation Board**

Sherlock is an open-source "detective board" that helps you connect the dots in complex investigations using AI. Whether you are debugging code, solving a mystery, or researching a topic, Sherlock organizes your data into a visual node graph and uses LLMs to find hidden connections.

![Sherlock Board](https://drive.google.com/file/d/1XP1Yv8gX6ScvpAvK9ffVSB-H_j-7pw3s/view?usp=sharing)

## 🚀 The Vision

We are building a tool where you can:
1.  **Dump Data**: Drag and drop PDFs, logs, images, and text snippets onto the canvas.
2.  **Visualize**: Elements become nodes in an infinite 2D space (using React Flow).
3.  **Collaborate**: Real-time multiplayer synchronization (like Figma) via WebSockets.
4.  **AI Analysis**: An integrated AI agent ("Watson") analyzes your files, summarizes them, and autonomously creates connections between nodes.

## 🛠️ The Stack

-   **Backend**: Python 3.11+, FastAPI, WebSockets (Native).
-   **Frontend**: React (Vite), Tailwind CSS, React Flow (Graph Visualization).
-   **Design**: Lucide Icons, Dark Mode First.

## 🚧 Current Status

We are currently in **Day 1 (Scaffolding Phase)**.
-   [x] FastAPI Server & WebSocket Broadcast
-   [x] React + Vite + Tailwind Setup
-   [x] React Flow Integration
-   [x] Real-time File Upload Pipeline
-   [ ] AI Agent Integration (Next Step)
-   [ ] Collaborative Cursor Tracking

## ⚡ Quick Start

### Backend
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate | Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` to start investigating.

## 🤝 Contributing

This is a hackathon project! Feel free to fork, open issues, or submit PRs. Let's build the ultimate investigation tool.
