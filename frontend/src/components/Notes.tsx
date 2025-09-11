import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Note {
  id: string;
  text: string;
  createdAt: string;
}

const Notes: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    axios.get('/api/notes').then(res => setNotes(res.data));
  }, []);

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/notes', { text });
      setNotes([...notes, res.data]);
      setText('');
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  return (
    <div className="section notes-container full-screen-section">
      <h2>Notes</h2>
      <form onSubmit={addNote} className="notes-form">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Add a note..." required className="notes-input" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {notes.map(n => (
          <li key={n.id}>
            <span>{n.text}</span>
            <span className="notes-date">{new Date(n.createdAt).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Notes;
