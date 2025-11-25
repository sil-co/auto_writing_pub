import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import path from 'path';

import userRoutes from './routes/userRoutes';
import booksRoutes from './routes/booksRoutes';
import bookRoutes from './routes/bookRoutes';
import { i18next } from './i18n/i18n';

dotenv.config();
const app = express();
let allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',')
    : [];

if (process.env.BASE_URL && !allowedOrigins.includes(process.env.BASE_URL)) {
    allowedOrigins.push(process.env.BASE_URL);
}

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('CORS policy violation: Origin not allowed'), false)
        }
    },
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use('/resources', express.static(path.join(__dirname, '..', 'resources')));
app.use(express.json());

// Manually set the request language
app.use((req, res, next) => {
    // Get the language from the client's Accept-Language header
    let lang = req.headers['accept-language']?.split(',')[0] || 'en';
    // If the language code includes a country code, get only the language code portion.
    lang = lang.split('-')[0]; // "ja-JP" -> "ja"
    i18next.changeLanguage(lang); // Change the language
    next();
});

// Manage all routes centrally
app.use('/api/users', userRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/book', bookRoutes);

export default app;

