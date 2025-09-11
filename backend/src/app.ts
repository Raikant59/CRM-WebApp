import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';

import contactRoutes from './routes/contactRoutes';
import dealRoutes from './routes/dealRoutes';
import taskRoutes from './routes/taskRoutes';
import authRoutes from './routes/authRoutes';

dotenv.config();
const app = express();
app.use(helmet());
app.use(cors({
	origin: process.env.NODE_ENV === 'production' ? 'https://your-frontend-domain.com' : '*',
	credentials: true
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/tasks', taskRoutes);

// Hide error details in production
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
	if (process.env.NODE_ENV === 'production') {
		return res.status(500).json({ message: 'Internal server error' });
	}
	next(err);
});

export default app;
