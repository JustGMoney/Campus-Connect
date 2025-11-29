import React, { useState } from 'react';

export default function Profile({ user = {}, onSave }) {
  const [form, setForm] = useState({ name: user.name || '', email: user.email || '', bio: user.bio || '' });

  const save = () => {
    onSave({ ...user, ...form });
  };

  return (
    <aside className="profile">
      <h2>Profile</h2>
      <label>Name</label>
      <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />

      <label>Email</label>
      <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />

      <label>Bio</label>
      <textarea rows={4} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />

      <button onClick={save}>Save</button>
    </aside>
  );
}
