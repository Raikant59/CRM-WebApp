import { Response } from 'express';
import { Task } from '../models/Task';
import { v4 as uuidv4 } from 'uuid';
import { AuthRequest } from '../middleware/auth';

let tasks: Task[] = [];

export const getTasks = (req: AuthRequest, res: Response) => {
  res.json(tasks.filter(t => t.userId === req.user?.id));
};

export const addTask = (req: AuthRequest, res: Response) => {
  const { contactId, dealId, description, dueDate } = req.body;
  const newTask: Task = {
    id: uuidv4(),
    userId: req.user!.id,
    contactId,
    dealId,
    description,
    dueDate: new Date(dueDate),
    completed: false,
    createdAt: new Date(),
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
};

export const updateTask = (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const idx = tasks.findIndex(t => t.id === id && t.userId === req.user?.id);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  tasks[idx] = { ...tasks[idx], ...req.body };
  res.json(tasks[idx]);
};

export const deleteTask = (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  tasks = tasks.filter(t => !(t.id === id && t.userId === req.user?.id));
  res.status(204).send();
};
