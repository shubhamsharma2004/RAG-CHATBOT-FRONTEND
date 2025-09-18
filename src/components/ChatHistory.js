import React from 'react';

const ChatHistory = ({ messages, onClose }) => {
  const userMessages = messages.filter(msg => msg.type === 'user');

  return (
    <div className="chat-history">
      <div className="history-header">
        <h3>Recent Questions</h3>
        <button onClick={onClose} className="close-btn">×</button>
      </div>
      <div className="history-content">
        {userMessages.length === 0 ? (
          <p className="no-history">No previous questions</p>
        ) : (
          <ul className="history-list">
            {userMessages.slice(-10).map((msg, index) => (
              <li key={index} className="history-item">
                <span className="history-question">{msg.content}</span>
                {msg.timestamp && (
                  <span className="history-time">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
