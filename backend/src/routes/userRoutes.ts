import { Router } from 'express';

import { userAuth, userLogin, userRegister } from '../controllers/userController';
import { authenticateToken } from '../middle/jwt';

const router = Router();

router.post('/auth', authenticateToken, userAuth);
router.post('/login', userLogin);
router.post('/register', userRegister); 

export default router;
