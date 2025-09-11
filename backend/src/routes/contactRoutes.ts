import { Router } from 'express';

import { getContacts, addContact, updateContact, deleteContact } from '../controllers/contactController';
import { requireAuth } from '../middleware/auth';


const router = Router();

router.get('/', requireAuth, getContacts);
router.post('/', requireAuth, addContact);
router.put('/:id', requireAuth, updateContact);
router.delete('/:id', requireAuth, deleteContact);

export default router;
