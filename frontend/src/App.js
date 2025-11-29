import React, { useState } from 'react';
import './App.css';
import GroupList from './components/GroupList';
import ChatWindow from './components/ChatWindow';
import Profile from './components/Profile';

function App() {
  const [tab, setTab] = useState('groups');
  const [user, setUser] = useState({ name: 'Student User', email: 'student@example.edu', bio: 'Computer Science major' });

  const initialGroups = [
    { id: 'g1', name: 'Computer Science Club', members: 24, description: 'Discuss CS topics and projects.' },
    { id: 'g2', name: 'Hiking Group', members: 12, description: 'Weekend hikes and socials.' },
    { id: 'g3', name: 'Study Buddies', members: 40, description: 'Find study partners and share notes.' },
  ];

  const [groups] = useState(initialGroups);

  const [selectedGroupId, setSelectedGroupId] = useState(initialGroups[0].id);

  const [messagesByGroup, setMessagesByGroup] = useState({
    g1: [
      { id: 1, author: 'Alice', text: 'Welcome to the CS Club!', time: '10:00' },
      { id: 2, author: 'Bob', text: 'Any study sessions this week?', time: '10:05' },
    ],
    g2: [
      { id: 1, author: 'Charlie', text: 'Trail this Saturday?', time: '09:20' },
    ],
    g3: [],
  });

  const openChat = (groupId) => {
    setSelectedGroupId(groupId);
    setTab('chat');
  };

  const sendMessage = (groupId, text) => {
    if (!text) return;
    setMessagesByGroup(prev => {
      const next = { ...prev };
      const list = next[groupId] ? [...next[groupId]] : [];
      list.push({ id: Date.now(), author: user.name, text, time: new Date().toLocaleTimeString() });
      next[groupId] = list;
      return next;
    });
  };

  const selectedGroup = groups.find(g => g.id === selectedGroupId) || groups[0];

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Campus Connect</h1>
        <nav className="tabs">
          <button className={tab === 'groups' ? 'active' : ''} onClick={() => setTab('groups')}>Groups</button>
          <button className={tab === 'chat' ? 'active' : ''} onClick={() => setTab('chat')}>Chat</button>
          <button className={tab === 'profile' ? 'active' : ''} onClick={() => setTab('profile')}>Profile</button>
        </nav>
      </header>

      <main className="app-main">
        {tab === 'groups' && (
          <GroupList groups={groups} onOpenChat={openChat} />
        )}

        {tab === 'chat' && (
          <ChatWindow
            group={selectedGroup}
            messages={messagesByGroup[selectedGroup.id] || []}
            onSend={(text) => sendMessage(selectedGroup.id, text)}
          />
        )}

        {tab === 'profile' && (
          <Profile user={user} onSave={(u) => setUser(u)} />
        )}
      </main>
    </div>
  );
}

export default App;
