import jwt, { JwtPayload } from 'jsonwebtoken';
import { Response, NextFunction } from 'express';
import 'dotenv/config';

import * as ET from '../types/expressTypes';

const USER_AUTH_SECRET_KEY = process.env.USER_AUTH_SECRET_KEY || 'USER_AUTH_SECRET_KEY';

const authenticateToken = (req: ET.AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        jwt.verify(token, USER_AUTH_SECRET_KEY, (err, decoded) => {
            if (err) {
                return res.status(403).json({ message: 'Invalid token' });
            }

            if (typeof decoded === 'object' && decoded !== null && 'exp' in decoded) {
                const user = decoded as JwtPayload;

                if (user.exp && typeof user.exp === 'number') {
                    const currentTime = Math.floor(Date.now() / 1000);
                    if (user.exp < currentTime) {
                        return res.status(401).json({ message: 'Token has expired' });
                    }
                }
            }

            req.user = decoded
            next();
        });

    } catch (error) {
        return res.status(403).json({ message: 'Invalid token' });
    }
};

export {authenticateToken};
