import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import * as ET from '../types/expressTypes';

import { prisma } from '../api/db/prisma';

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

export const createUser = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    try {
        const newUser = await prisma.user.create({
            data: {
                email,
                password,
                name,
            },
        });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create user' });
    }
};

export const userAuth = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user; 

        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const foundUser = await prisma.user.findUnique({
            where: { id: user.id },
        });

        if (!foundUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        const result = { email: foundUser.email, name: foundUser.name }
        res.json(result);
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}

export const userLogin = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const USER_AUTH_SECRET_KEY = process.env.USER_AUTH_SECRET_KEY || 'USER_AUTH_SECRET_KEY';

        const token = jwt.sign({ id: user.id, email: user.email }, USER_AUTH_SECRET_KEY, { expiresIn: '1d' });

        res.json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

export const userRegister = async (req: Request, res: Response) => {
    try {
        const { email, password, name } = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
            },
        });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error: any) {
        if (error.code === 'P2002') { // Unique constraint violation in Prisma
            res.status(400).json({ message: 'Email already exists' });
        } else {
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}