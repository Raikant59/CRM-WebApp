import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Deal {
  id: string;
  contactId: string;
  value: number;
  stage: string;
  createdAt: string;
}

const DealList: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [value, setValue] = useState('');
  const [stage, setStage] = useState('New Lead');

  useEffect(() => {
    axios.get('/api/deals').then(res => setDeals(res.data));
  }, []);

  const addDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await axios.post('/api/deals', { value: Number(value), stage });
    setDeals([...deals, res.data]);
    setValue('');
    setStage('New Lead');
  };

  return (
    <div>
      <h2>Deals</h2>
      <form onSubmit={addDeal}>
        <input value={value} onChange={e => setValue(e.target.value)} placeholder="Value" required type="number" />
        <select value={stage} onChange={e => setStage(e.target.value)}>
          <option>New Lead</option>
          <option>Contacted</option>
          <option>Proposal</option>
          <option>Won</option>
          <option>Lost</option>
        </select>
        <button type="submit">Add</button>
      </form>
      <ul>
        {deals.map(d => (
          <li key={d.id}>
            <span>
              <strong>{d.stage}</strong> <span className="blue">- ${d.value}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DealList;
