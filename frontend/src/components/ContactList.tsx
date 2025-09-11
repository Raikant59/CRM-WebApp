import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  createdAt: string;
}


const ContactList: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const fetchContacts = () => {
    axios.get('/api/contacts').then(res => setContacts(res.data));
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post('/api/contacts', { name, email });
    setName('');
    setEmail('');
    fetchContacts();
  };

  const startEdit = (c: Contact) => {
    setEditingId(c.id);
    setEditName(c.name);
    setEditEmail(c.email);
  };

  const saveEdit = async (id: string) => {
    await axios.put(`/api/contacts/${id}`, { name: editName, email: editEmail });
    setEditingId(null);
    fetchContacts();
  };

  const deleteContact = async (id: string) => {
    await axios.delete(`/api/contacts/${id}`);
    fetchContacts();
  };

  return (
    <div>
      <h2>Contacts</h2>
      <form onSubmit={addContact}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <button type="submit">Add</button>
      </form>
      <ul>
        {contacts.map(c => (
          <li key={c.id}>
            {editingId === c.id ? (
              <>
                <input value={editName} onChange={e => setEditName(e.target.value)} placeholder="Name" />
                <input value={editEmail} onChange={e => setEditEmail(e.target.value)} placeholder="Email" />
                <button onClick={() => saveEdit(c.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span>
                  <strong>{c.name}</strong> <span className="blue">({c.email})</span>
                </span>
                <button onClick={() => startEdit(c)} className="edit-btn">Edit</button>
                <button onClick={() => deleteContact(c.id)} className="delete-btn">Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactList;
