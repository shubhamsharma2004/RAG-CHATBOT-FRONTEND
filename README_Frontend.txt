RAG Chatbot Frontend
====================

This is the frontend (React) for the RAG Chatbot Assignment.
It provides a simple chat UI where users can start a session, ask questions, view history, and clear chats.

------------------------------------------------------------
Tech Stack
------------------------------------------------------------
- React (Create React App)
- React Hooks
- Fetch API
- Sass for styling

------------------------------------------------------------
Setup Instructions
------------------------------------------------------------
1. Go to frontend folder:
   cd frontend

2. Install dependencies:
   npm install

3. Start the frontend:
   npm start

4. Open browser at:
   http://localhost:3000 (default)
   If port 3000 is already in use (backend), CRA will ask to run on another port (e.g., 3001). Press Y.

------------------------------------------------------------
Backend Connection
------------------------------------------------------------
By default, frontend makes requests to:
http://localhost:3000/api/chat

If your backend is running on a different port (e.g., 5000), update:
- src/App.js
- src/components/ChatContainer.js

Change the API base URL accordingly:
const API_BASE = "http://localhost:5000/api/chat";

------------------------------------------------------------
Features
------------------------------------------------------------
- Start a new session (auto-generated)
- Ask questions → answers from backend (Gemini/OpenAI)
- Persistent chat history loaded from Redis
- Clear chat button
- Simple styled chat bubbles (user right, bot left)

------------------------------------------------------------
Demo
------------------------------------------------------------
- Type a question → See bot response
- Refresh page → Previous chat history reloaded
- Press "Clear Chat" → Session history cleared from Redis
