import { JwtPayload } from 'jsonwebtoken';
import 'i18next';
import { Request, Response, NextFunction } from 'express';

export interface JwtPayloadEx extends JwtPayload {
    exp?: number;
}

export interface AuthenticatedRequest extends Request {
    user?: JwtPayload | string;
}
