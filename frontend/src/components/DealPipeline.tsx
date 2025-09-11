import React, { useEffect, useState } from 'react';
import axios from 'axios';

const stages = ['New Lead', 'Contacted', 'Proposal', 'Won', 'Lost'];

const DealPipeline: React.FC = () => {
  const [deals, setDeals] = useState<any[]>([]);

  useEffect(() => {
    axios.get('/api/deals').then(res => setDeals(res.data));
  }, []);

  const moveDeal = async (id: string, newStage: string) => {
    const deal = deals.find(d => d.id === id);
    if (!deal) return;
    await axios.put(`/api/deals/${id}`, { ...deal, stage: newStage });
    setDeals(deals.map(d => d.id === id ? { ...d, stage: newStage } : d));
  };

  return (
    <div className="pipeline-container">
      {stages.map(stage => (
        <div className="pipeline-column" key={stage}>
          <div className="pipeline-header">{stage}</div>
          {deals.filter(d => d.stage === stage).map(deal => (
            <div className="pipeline-card" key={deal.id}>
              <div><strong>${deal.value}</strong></div>
              <div className="blue pipeline-contact">{deal.contactId}</div>
              <div className="pipeline-actions">
                {stages.filter(s => s !== stage).map(s => (
                  <button key={s} onClick={() => moveDeal(deal.id, s)}>{s}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DealPipeline;
