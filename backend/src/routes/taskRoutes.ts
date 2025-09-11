import { Router } from 'express';

import { getTasks, addTask, updateTask, deleteTask } from '../controllers/taskController';
import { requireAuth } from '../middleware/auth';


const router = Router();

router.get('/', requireAuth, getTasks);
router.post('/', requireAuth, addTask);
router.put('/:id', requireAuth, updateTask);
router.delete('/:id', requireAuth, deleteTask);

export default router;
