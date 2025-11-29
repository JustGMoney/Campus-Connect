import React, { useState, useRef, useEffect } from 'react';

export default function ChatWindow({ group = {}, messages = [], onSend }) {
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages, group.id]);

  const submit = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <section className="chat-window">
      <div className="chat-header">
        <h2>{group.name}</h2>
        <div className="muted">Members: {group.members}</div>
      </div>

      <div className="messages">
        {messages.length === 0 && <div className="muted">No messages yet — say hello!</div>}
        {messages.map(m => (
          <div key={m.id} className="message">
            <div className="meta">{m.author} • {m.time}</div>
            <div className="text">{m.text}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="composer">
        <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') submit(); }} placeholder="Write a message..." />
        <button onClick={submit}>Send</button>
      </div>
    </section>
  );
}
