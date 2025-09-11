import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DashboardStats: React.FC = () => {
  const [contacts, setContacts] = useState(0);
  const [deals, setDeals] = useState(0);
  const [tasks, setTasks] = useState(0);
  const [won, setWon] = useState(0);
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    axios.get('/api/contacts').then(res => setContacts(res.data.length));
    axios.get('/api/deals').then(res => {
      setDeals(res.data.length);
      setWon(res.data.filter((d: any) => d.stage === 'Won').length);
      setRevenue(res.data.filter((d: any) => d.stage === 'Won').reduce((sum: number, d: any) => sum + d.value, 0));
    });
    axios.get('/api/tasks').then(res => setTasks(res.data.length));
  }, []);

  return (
    <div className="dashboard-stats">
      <div className="stat-card">
        <div className="stat-label">Contacts</div>
        <div className="stat-value">{contacts}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Deals</div>
        <div className="stat-value">{deals}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Won Deals</div>
        <div className="stat-value">{won}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Revenue</div>
        <div className="stat-value">${revenue}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Tasks</div>
        <div className="stat-value">{tasks}</div>
      </div>
    </div>
  );
};

export default DashboardStats;
