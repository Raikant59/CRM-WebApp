import { Response } from 'express';
import { Deal, DealStage } from '../models/Deal';
import { v4 as uuidv4 } from 'uuid';
import { AuthRequest } from '../middleware/auth';

let deals: Deal[] = [];

export const getDeals = (req: AuthRequest, res: Response) => {
  res.json(deals.filter(d => d.userId === req.user?.id));
};

export const addDeal = (req: AuthRequest, res: Response) => {
  const { contactId, value, stage } = req.body;
  const newDeal: Deal = {
    id: uuidv4(),
    userId: req.user!.id,
    contactId,
    value,
    stage: stage as DealStage,
    createdAt: new Date(),
  };
  deals.push(newDeal);
  res.status(201).json(newDeal);
};

export const updateDeal = (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const idx = deals.findIndex(d => d.id === id && d.userId === req.user?.id);
  if (idx === -1) return res.status(404).json({ message: 'Deal not found' });
  deals[idx] = { ...deals[idx], ...req.body };
  res.json(deals[idx]);
};

export const deleteDeal = (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  deals = deals.filter(d => !(d.id === id && d.userId === req.user?.id));
  res.status(204).send();
};
