import React, { useEffect, useState, useRef } from 'react';
import './ChatContainer.scss';

const API_BASE = 'http://localhost:3000/api/chat'; 

export default function ChatContainer({ sessionId }) {
  const [messages, setMessages] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const boxRef = useRef(null);

  // Load history
  useEffect(() => {
    if (!sessionId) return;
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/history/${sessionId}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const hist = await res.json();
        if (Array.isArray(hist) && hist.length) setMessages(hist.map(h => ({ role: h.role, text: h.text })));
        else setMessages([]);
        scrollToBottom();
      } catch (err) {
        console.warn('Failed to load history:', err);
        setMessages([]);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  // scroll bottom helper
  const scrollToBottom = () => {
    setTimeout(() => {
      if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
    }, 80);
  };

  // send message
  const sendMessage = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setErrorMsg(null);

    const text = query.trim();
    setMessages(prev => [...prev, { role: 'user', text }]);
    setQuery('');
    scrollToBottom();

    try {
      const res = await fetch(`${API_BASE}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, query: text })
      });
      if (!res.ok) {
        const t = await res.text();
        throw new Error(`HTTP ${res.status} - ${t}`);
      }
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.answer || '[no answer]' }]);
      scrollToBottom();
    } catch (err) {
      console.error('sendMessage error', err);
      setErrorMsg(err.message || 'Network error');
      setMessages(prev => [...prev, { role: 'bot', text: '⚠️ Oops — failed to fetch response.' }]);
      scrollToBottom();
    } finally {
      setLoading(false);
    }
  };

  // clear chat
  const clearChat = async () => {
    if (!window.confirm('🧹 Clear chat history?')) return;
    try {
      const res = await fetch(`${API_BASE}/clear`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setMessages([]);
      alert('✅ Chat history cleared.');
    } catch (err) {
      console.error('clear error', err);
      alert('❌ Failed to clear chat. See console.');
    }
  };

  // keyboard handler
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!loading && query.trim()) sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="title">
          <div className="logo">📰</div>
          <div>
            <div className="title-main">News RAG Chat</div>
            <div className="title-sub">Ask questions about the latest indexed news</div>
          </div>
        </div>

        <div className="header-actions">
          <button className="clear-btn" onClick={clearChat} title="Clear chat history">🧹 Clear</button>
        </div>
      </div>

      <div className="chat-main">
        <aside className="sidebar">
          <div className="sidebar-section">
            <div className="sidebar-title">Example prompts</div>
            <ul>
              <li onClick={() => { setQuery('Summarize the latest technology news.'); }}>Summarize latest tech</li>
              <li onClick={() => { setQuery('What are the top finance headlines today?'); }}>Top finance headlines</li>
              <li onClick={() => { setQuery('Any major climate or environment updates?'); }}>Climate updates</li>
            </ul>
          </div>
        </aside>

        <section className="chat-panel">
          <div className="chat-box" ref={boxRef}>
            {messages.length === 0 && (
              <div className="chat-placeholder">🤖 Ask me anything about the news — try: “Summarize the latest tech headlines.”</div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`chat-message ${m.role}`}>
                <div className="avatar">{m.role === 'user' ? '👤' : '🤖'}</div>
                <div className="bubble">{m.text}</div>
              </div>
            ))}

            {loading && <div className="chat-loading">⏳ Thinking...</div>}
            {errorMsg && <div className="chat-error">⚠️ {errorMsg}</div>}
          </div>
          

          <div className="chat-input-box">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="✍️ Type your question here... (Enter to send)"
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              className="send-btn"
              onClick={sendMessage}
              disabled={loading || !query.trim()}
              title="Send"
            >
              ➤
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
