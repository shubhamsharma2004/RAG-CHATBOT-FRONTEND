import React, { useState } from 'react';

const InputBox = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  return (
    <div className="input-box">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={disabled ? "Processing..." : "Ask about tech, climate, healthcare..."}
          disabled={disabled}
          autoFocus
        />
        <button type="submit" disabled={disabled || !input.trim()}>
          {disabled ? '⏳' : '📤'}
        </button>
      </form>
    </div>
  );
};

export default InputBox;