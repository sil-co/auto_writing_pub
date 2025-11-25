import { Response } from 'express';

import * as ET from '../types/expressTypes';
import { outputErrorLog } from '../util/logger';

import { prisma } from '../api/db/prisma';

export const getBooksUserID = async (req: ET.AuthenticatedRequest, res: Response) => {
    const user = req.user;
    if (!user || typeof user === 'string') {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        const books = await prisma.book.findMany({
            select: {
                id: true,
                title: true,
                author: true,
                genre: true,
                toc: false,
                htmlBody: false,
                mdBody: false,
                htmlUsage: false,
                mdUsage: false,
                language: true,
                summary: false,
                isPublished: true,
                kindle: true,
                isGptRunning: true,
                coverImageId: true,
                temporaryGpt: false,
                gptProgress: true,
                publishedAt: true,
                createdAt: true,
                updatedAt: true,
            },
            where: {
                userId: user.id,
                deleted: false
            },
            orderBy: {
                id: 'asc'
            }
        });
        res.json(books);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error fetching books: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to fetch books',
        });
    }
}