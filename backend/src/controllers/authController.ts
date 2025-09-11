import { Request, Response } from 'express';
import { User } from '../models/User';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const users: User[] = [];
const JWT_SECRET = 'your_jwt_secret'; // In production, use env vars

export const signup = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Username already exists' });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user: User = {
    id: uuidv4(),
    username,
    password: hashed,
    createdAt: new Date(),
  };
  users.push(user);
  res.status(201).json({ message: 'User created' });
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
};
