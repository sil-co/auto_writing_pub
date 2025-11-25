import { TFunction } from 'i18next';

declare module 'marked-toc';
declare module 'remark-parse';

declare module 'express' {
    interface Request {
        t?: TFunction; 
    }
}