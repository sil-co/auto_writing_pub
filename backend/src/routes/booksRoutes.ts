import { Router } from 'express';

import { getBooksUserID, } from '../controllers/booksController';
import { authenticateToken } from '../middle/jwt';

const router = Router();

router.get('/', authenticateToken, getBooksUserID);

export default router;
