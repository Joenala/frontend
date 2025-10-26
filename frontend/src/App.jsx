import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const apiUrl = process.env.REACT_APP_API_URL;

  useEffect(() => {
    axios.get(`${apiUrl}/contacts`).then(res => setContacts(res.data));
  }, [apiUrl]);

  const submit = async e => {
    e.preventDefault();
    await axios.post(`${apiUrl}/contacts`, form);
    setForm({ name: '', email: '', phone: '' });
    const res = await axios.get(`${apiUrl}/contacts`);
    setContacts(res.data);
  };

  return (
    <div>
      <h1>MiniCRM</h1>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}/>
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}/>
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}/>
        <button type="submit">Add</button>
      </form>
      <ul>
        {contacts.map(c => (
          <li key={c._id}>{c.name} — {c.email} — {c.phone}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
