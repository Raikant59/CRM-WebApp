import { Router } from 'express';

import { getDeals, addDeal, updateDeal, deleteDeal } from '../controllers/dealController';
import { requireAuth } from '../middleware/auth';


const router = Router();

router.get('/', requireAuth, getDeals);
router.post('/', requireAuth, addDeal);
router.put('/:id', requireAuth, updateDeal);
router.delete('/:id', requireAuth, deleteDeal);

export default router;
