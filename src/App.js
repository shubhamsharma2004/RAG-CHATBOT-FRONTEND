import React, { useState, useEffect } from 'react';
import ChatContainer from './components/ChatContainer';
import './App.scss';

function App() {
  const [sessionId, setSessionId] = useState(null);
  const [offlineNote, setOfflineNote] = useState(null);

  useEffect(() => {
    const existing = localStorage.getItem('sessionId');
    if (existing) { setSessionId(existing); return; }
    (async () => {
      try {
        const res = await fetch('http://localhost:3000/api/chat/session', { method: 'POST' });
        if (!res.ok) throw new Error('No backend');
        const data = await res.json();
        const id = data.sessionId;
        localStorage.setItem('sessionId', id);
        setSessionId(id);
      } catch (e) {
        const id = 'sid_' + Math.random().toString(36).slice(2);
        localStorage.setItem('sessionId', id);
        setSessionId(id);
        setOfflineNote('Backend unreachable — running with local fallback.');
      }
    })();
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>RAG News Chatbot</h1>
        <p>Ask questions about recent news articles!</p>
      </header>

      {offlineNote && <div style={{ color: 'crimson', textAlign: 'center' }}>{offlineNote}</div>}

      {sessionId ? <ChatContainer sessionId={sessionId} /> : <div>Initializing...</div>}
    </div>
  );
}

export default App;
