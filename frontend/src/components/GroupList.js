import React from 'react';

export default function GroupList({ groups = [], onOpenChat }) {
  return (
    <aside className="group-list">
      <h2>Your Groups</h2>
      {groups.map(g => (
        <div key={g.id} className="group-item">
          <h3>{g.name}</h3>
          <p>{g.description}</p>
          <div className="actions">
            <button onClick={() => onOpenChat(g.id)}>Open Chat</button>
          </div>
        </div>
      ))}
    </aside>
  );
}
