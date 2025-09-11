import { Response } from 'express';
import { Contact } from '../models/Contact';
import { v4 as uuidv4 } from 'uuid';
import { AuthRequest } from '../middleware/auth';

let contacts: Contact[] = [];

export const getContacts = (req: AuthRequest, res: Response) => {
  res.json(contacts.filter(c => c.userId === req.user?.id));
};

export const addContact = (req: AuthRequest, res: Response) => {
  const { name, email, phone, company } = req.body;
  const newContact: Contact = {
    id: uuidv4(),
    userId: req.user!.id,
    name,
    email,
    phone,
    company,
    createdAt: new Date(),
  };
  contacts.push(newContact);
  res.status(201).json(newContact);
};

export const updateContact = (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const idx = contacts.findIndex(c => c.id === id && c.userId === req.user?.id);
  if (idx === -1) return res.status(404).json({ message: 'Contact not found' });
  contacts[idx] = { ...contacts[idx], ...req.body };
  res.json(contacts[idx]);
};

export const deleteContact = (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  contacts = contacts.filter(c => !(c.id === id && c.userId === req.user?.id));
  res.status(204).send();
};
