import React, { useEffect, useRef } from 'react';

const MessageList = ({ messages, loading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="message-list">
      {messages.length === 0 && (
        <div className="welcome-message">
          <h3>Welcome! 👋</h3>
          <p>Try asking:</p>
          <ul>
            <li>"What's the latest tech news?"</li>
            <li>"Tell me about climate change"</li>
            <li>"Any news about electric vehicles?"</li>
          </ul>
        </div>
      )}
      
      {messages.map((msg, index) => (
        <div key={index} className={`message ${msg.type}`}>
          <div className="message-content">
            {msg.content}
          </div>
        </div>
      ))}
      
      {loading && (
        <div className="message bot">
          <div className="message-content">
            Typing...
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;