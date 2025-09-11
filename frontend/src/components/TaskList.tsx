import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Task {
  id: string;
  description: string;
  dueDate: string;
  completed: boolean;
  createdAt: string;
}

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    axios.get('/api/tasks').then(res => setTasks(res.data));
  }, []);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await axios.post('/api/tasks', { description, dueDate });
    setTasks([...tasks, res.data]);
    setDescription('');
    setDueDate('');
  };

  return (
    <div>
      <h2>Tasks</h2>
      <form onSubmit={addTask}>
        <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required />
        <input value={dueDate} onChange={e => setDueDate(e.target.value)} placeholder="Due Date" type="date" required />
        <button type="submit">Add</button>
      </form>
      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            <span>
              <strong>{t.description}</strong> <span className="blue">(Due: {t.dueDate})</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
