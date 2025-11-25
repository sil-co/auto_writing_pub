import { Router } from 'express';
import multer from 'multer';
import fs from 'fs-extra';
import crypto from 'crypto';

import path from 'path';

import { authenticateToken } from '../middle/jwt';
import * as ET from '../types/expressTypes';
import {
    getBookAll,
    getBook,
    getBookMdBody,
    getBookHtmlBody,
    getBookIsGpt,
    getBookMdUsage,
    getBookHtmlUsage,
    getBookTemporaryGpt,
    getBookCover,
    generateHtml,
    createBook,
    runGptToc,
    runGptIntroduction,
    runGptSummary,
    runGptAfterEnd,
    runGptCover,
    uploadCover,
    uploadImage,
    extractUsage,
    updateBook,
    deleteBook,
} from '../controllers/bookController';

const router = Router();
const storage = multer.diskStorage({
    destination: (req: ET.AuthenticatedRequest, file, cb) => {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return cb(new Error('Unauthorized'), '');
        }
        const userId = user.id;

        if (!userId) {
            return cb(new Error('Unauthorized'), '');
        }
        const userFolder = path.join(__dirname, '..', '..', 'resources', 'image', 'userid', userId.toString());
        if (!fs.existsSync(userFolder)) { fs.mkdirSync(userFolder, { recursive: true }); }
        cb(null, userFolder);
    },
    filename: async (req: ET.AuthenticatedRequest, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}`;
        const extension = path.extname(file.originalname); 
        const newFileName = `${uniqueSuffix}${extension}`;
        cb(null, newFileName); 
    },
});
const imageUpload = multer({ storage });

router.get('/:id', authenticateToken, getBook);
router.get('/all/:id', authenticateToken, getBookAll);
router.get('/mdbody/:id', authenticateToken, getBookMdBody);
router.get('/htmlbody/:id', authenticateToken, getBookHtmlBody);
router.get('/isgpt/:id', authenticateToken, getBookIsGpt);
router.get('/mdusage/:id', authenticateToken, getBookMdUsage);
router.get('/htmlusage/:id', authenticateToken, getBookHtmlUsage);
router.get('/temporarygpt/:id', authenticateToken, getBookTemporaryGpt);
router.get('/cover/:id', getBookCover);

router.post('/generate-html', authenticateToken, generateHtml);
router.post('/create', authenticateToken, createBook);
router.post('/gpt/toc', authenticateToken, runGptToc);
router.post('/gpt/introduction', authenticateToken, runGptIntroduction);
router.post('/gpt/summary', authenticateToken, runGptSummary);
router.post('/gpt/afterend', authenticateToken, runGptAfterEnd);
router.post('/gpt/cover', authenticateToken, runGptCover);
router.post('/cover/upload', authenticateToken,  imageUpload.single('cover'), uploadCover);
router.post('/image/upload', authenticateToken,  imageUpload.single('image'), uploadImage);
router.post('/extract', authenticateToken, extractUsage);

router.put('/:id', authenticateToken, updateBook);

router.delete('/:id', authenticateToken, deleteBook);
export default router;
