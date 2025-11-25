import { Request, Response } from 'express';
import fs from 'fs-extra';
import 'dotenv/config';
import axios from 'axios';
import crypto from 'crypto';
import { marked } from 'marked';
import JSZip from 'jszip';
import sharp from 'sharp';
import hljs from 'highlight.js';

import path from 'path';

import OpenaiApi from '../api/openai/openai';
import * as OT from '../types/openaiTypes';
import * as BT from '../types/bookDataType';
import * as ET from '../types/expressTypes';
import { outputErrorLog } from '../util/logger';
import { prisma } from '../api/db/prisma';

export const getBookAll = async (req: ET.AuthenticatedRequest, res: Response) => {
    const user = req.user;
    if (!user || typeof user === 'string') {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            where: {
                id: id,
                deleted: false
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error fetching bookData by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to fetch bookData by ID',
        });
    }
}

export const getBook = async (req: ET.AuthenticatedRequest, res: Response) => {
    const user = req.user;
    if (!user || typeof user === 'string') {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            select: {
                id: true,
                title: true,
                author: true,
                genre: true,
                toc: true,
                introduction: true,
                language: true,
                summary: true,
                isPublished: true,
                kindle: true,
                coverImageId: true,
                defaultStyle: true,
                afterEnd: true,
                otherBooks: true,
                publishedAt: true,
                createdAt: true,
                updatedAt: true,
                User: {
                    select: {
                        gptEnabled: true,
                    }
                }
            },
            where: {
                id: id,
                deleted: false
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error fetching bookData by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to fetch bookData by ID',
        });
    }
}

export const getBookMdBody = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            select: {
                mdBody: true,
            },
            where: {
                id: id,
                deleted: false,
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error get HtmlBody by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to get HtmlBody by ID',
        });
    }
}

export const getBookHtmlBody = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            select: {
                htmlBody: true,
            },
            where: {
                id: id,
                deleted: false,
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error get HtmlBody by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to get HtmlBody by ID',
        });
    }
}

export const getBookIsGpt = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            select: {
                isGptRunning: true,
            },
            where: {
                id: id,
                deleted: false,
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error get HtmlBody by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to get HtmlBody by ID',
        });
    }
}

export const getBookMdUsage = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            select: {
                mdUsage: true,
            },
            where: {
                id: id,
                deleted: false,
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error get Markdown Usage by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to get Markdown Usage by ID',
        });
    }
}

export const getBookHtmlUsage = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            select: {
                htmlUsage: true,
            },
            where: {
                id: id,
                deleted: false,
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error get HtmlUsage by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to get HtmlUsage by ID',
        });
    }
}

export const getBookTemporaryGpt = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const bookData = await prisma.book.findUnique({
            select: {
                temporaryGpt: true,
            },
            where: {
                id: id,
                deleted: false,
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });
        res.json(bookData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error get HtmlUsage by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to get HtmlUsage by ID',
        });
    }
}

export const getBookCover = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const coverImageData = await prisma.coverImage.findUnique({
            select: {
                imagePath: true,
            },
            where: {
                id: id,
            },
        });
        if (!coverImageData) return res.status(404).json({ error: 'Image not found' });
        res.json(coverImageData);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error get Cover Image : ' + errorDetails);
        res.status(500).json({
            error: 'Failed to get Cover Image ',
        });
    }
}

export const generateHtml = async (req: ET.AuthenticatedRequest, res: Response) => {
    const user = req.user;
    if (!user || typeof user === 'string') {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const contentStatus = req.body as Record<BT.ContentOption['columnName'], boolean>;
    const bookId: string = req.body.bookId as string;

    const book = await prisma.book.findUnique({
        select: {
            id: true,
            title: true,
            author: true,
            toc: contentStatus.toc,
            mdBody: contentStatus.mdBody,
            coverImageId: contentStatus.coverImageId,
            introduction: contentStatus.introduction,
            afterEnd: contentStatus.afterEnd,
            otherBooks: contentStatus.otherBooks,
            defaultStyle: true,
            language: true,
        },
        where: {
            id: bookId,
            deleted: false
        },
    });

    if (!book) {
        return res.status(401).json({ message: 'book not founded' });
    }

    let coverImage: {
        imagePath: string;
    } | null;
    let coverMd: string = '';
    if (book.coverImageId) {
        coverImage = await prisma.coverImage.findUnique({
            select: {
                imagePath: true,
            },
            where: {
                id: book.coverImageId,
            }
        });

        coverMd = coverImage?.imagePath ? (() => {
            const parts = coverImage.imagePath.split('.');
            const extension = parts.pop();
            const fileName = parts.join('.');
            return `![cover](${fileName}_bh.${extension}) \n`;
        })() : '';
    }

    const title = contentStatus.title ? `# ${book.title} \n` : '';
    const intro = book.introduction ? book.introduction + '\n' : '';
    const mdBody = book.mdBody ? book.mdBody + '\n' : '';
    const afterEnd = book.afterEnd ? book.afterEnd + '\n' : '';
    const otherBooks = book.otherBooks ? book.otherBooks + '\n' : '';
    const defaultStyle = book.defaultStyle ? book.defaultStyle + '\n' : '';

    let markdownText = title + coverMd + intro + mdBody + afterEnd + otherBooks;

    let toc = [];

    const generateToc = (markdown: string) => {
        const lines = markdown.split('\n');
        const tocItems = lines
            .filter(line => /^#\s/.test(line) || /^##\s/.test(line) || /^###\s/.test(line) || /^####\s/.test(line) || /^#####\s/.test(line)) 
            .map(line => {
                let level;
                if (line.startsWith('#####')) { level = 5; }
                else if (line.startsWith('####')) { level = 4; }
                else if (line.startsWith('###')) { level = 3; }
                else if (line.startsWith('##')) { level = 2; }
                else { level = 1; }
                const text = line.replace(/^#+\s*/, ''); // Remove `##` or `###` and get the heading test
                const slug = text.toLowerCase().replace(/\s+/g, '-'); // Slug (Link ID)
                toc.push({ level, text, slug });

                // Different styles depending on indentation level
                return `<li class="toc-level-${level}">
                <a href="#${slug}">${text}</a>
                </li>`;
            });
        return `<ul class="toc">\n${tocItems.join('\n')}\n</ul>`;
    }

    let tocHtml = generateToc(markdownText) + '\n\n';
    markdownText = title + coverMd + tocHtml + intro + mdBody + afterEnd + otherBooks;

    const renderer = new marked.Renderer();

    renderer.code = ({ text, lang, escaped }: { text: string; lang?: string; escaped?: boolean }) => {
        const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext'; // Consider the case where `lang` is undefined
        const highlighted = hljs.highlight(text, { language }).value;
        return `<div class="code-wrapper"><pre><code class="hljs ${language}">${highlighted}</code></pre></div>`;
    };

    renderer.heading = ({ text, depth }: { text: string; depth: number; }) => {
        const slug = text.toLowerCase().replace(/\s+/g, '-'); // Slugify (used as an ID)
        return `<h${depth} id="${slug}">${text}</h${depth}>`;
    };

    // Set a custom renderer in the marked options
    marked.setOptions({
        renderer,
        gfm: true, // Enable GitHub Flavored Markdown
        breaks: true, // Preserve line breaks as they are
    });

    let htmlContent = await marked(markdownText);
    const imageRegex = /<img[^>]+src="([^">]+)"/g;
    let images = [];
    let match;
    while ((match = imageRegex.exec(htmlContent)) !== null) {
        images.push(match[1]);
    }

    const zip = new JSZip();
    const tempDir = path.join(__dirname, '..', '..', 'output', 'temp');
    await fs.ensureDir(tempDir); 
    const imagesDirInZip = 'images';

    for (const [index, imageUrl] of images.entries()) {
        try {
            const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
            const imageExtension = path.extname(imageUrl);
            const imageName = `image_${index + 1}${imageExtension}`;
            const imagePathInZip = `${imagesDirInZip}/${imageName}`;
            // Add image to zip
            zip.file(imagePathInZip, response.data);
            htmlContent = htmlContent.replace(imageUrl, `./${imagePathInZip}`);
        } catch (e) {
            const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
            await outputErrorLog(`Error downloading image: ${imageUrl}` + errorDetails);
        }
    }

    htmlContent = `
<!DOCTYPE html>
<html lang="${book.language || 'en'}">
<head>
<meta charset="UTF-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${defaultStyle}</style>
<title>${book.title}</title>
</head>
<body>
<div id="all-wrapper">
${htmlContent}
</div>
</body>
</html>
    `;

    zip.file(`${book.title}.html`, htmlContent);
    const zipFile = await zip.generateAsync({ type: 'nodebuffer' });

    const zipFileName = `${book.title}_${Date.now()}.zip`;
    const zipFilePath = path.join(tempDir, zipFileName);
    await fs.writeFile(zipFilePath, zipFile);
    res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(zipFileName)}`);
    res.download(zipFilePath, zipFileName, async (e) => {
        if (e) {
            const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
            await outputErrorLog('Error sending the zip file:' + errorDetails);
            res.status(500).send('An error occurred while sending the file.');
        } else {
            await fs.remove(zipFilePath);
        }
    });
}

export const createBook = async (req: ET.AuthenticatedRequest, res: Response) => {
    const user = req.user;
    if (!user || typeof user === 'string') {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        await prisma.book.create({
            data: {
                userId: user.id,
                ...req.body,
            },
        });

        res.json('Book created successfully!');
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error fetching book: ' + errorDetails);

        res.status(500).json({
            error: 'Failed to Create book',
        });
    }
}

export const runGptToc = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const gptReqBody: OT.ReqBodyGpt = req.body;
        const id = gptReqBody.id;
        try {
            if (!gptReqBody.language) { return res.status(500).json({ message: 'Not founded language' })}
            const userData = await prisma.user.findUnique({
                select: {
                    gptEnabled: true,
                },
                where: {
                    id: user.id,
                }
            })

            if (!userData?.gptEnabled) { return res.status(404).json({ message: 'Not subscribed' }); }

            await prisma.book.update({
                data: { isGptRunning: true },
                where: {
                    id: id,
                    deleted: false,
                },
            });

            const openaiApi: OpenaiApi = new OpenaiApi();
            const roleSystem: OT.RoleSystemType = openaiApi.gptRoleSystem(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const roleUser: OT.RoleUserType = openaiApi.gptRoleUser(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const gptMessages: OT.GptMessage[] = [
                roleSystem,
                roleUser
            ];

            const dirPath = path.join(__dirname, '..', '..', 'log', gptReqBody.contentType);
            await fs.ensureDir(dirPath);
            const filePath = path.join(dirPath, `${gptReqBody.title}.txt`);
            fs.appendFileSync(filePath, JSON.stringify(gptMessages, null, 2), 'utf-8');

            const completion = await openaiApi.startGpt(openaiApi.models.gpt4o, gptMessages);

            fs.appendFileSync(filePath, JSON.stringify(completion, null, 2), 'utf-8');

            const result: string = completion.choices[0].message.content || '';
            res.json(result);
        } catch (e: any) {
            const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
            await outputErrorLog('Error fetching book: ' + errorDetails);
            res.status(500).json({
                error: 'Failed to Run Gpt of Table Of Contents.',
            });
        } finally {
            await prisma.book.update({
                data: { isGptRunning: false },
                where: {
                    id: id,
                    deleted: false,
                },
            });
        }
    } catch (e) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error Delete by ID:  ' + errorDetails);
        res.status(500).json({
            error: 'Failed to gpt.',
        });
    }
}

export const runGptSummary = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const gptReqBody: OT.ReqBodyGpt = req.body;
        const id = gptReqBody.id;
        try {
            if (!gptReqBody.language) { return res.status(500).json({ message: 'Not founded language' })}

            const userData = await prisma.user.findUnique({
                select: {
                    gptEnabled: true,
                },
                where: {
                    id: user.id,
                }
            })

            if (!userData?.gptEnabled) { return res.status(404).json({ message: 'Not subscribed' }); }

            await prisma.book.update({
                data: { isGptRunning: true },
                where: {
                    id: id,
                    deleted: false,
                },
            });

            const openaiApi: OpenaiApi = new OpenaiApi();
            const roleSystem: OT.RoleSystemType = openaiApi.gptRoleSystem(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const roleUser: OT.RoleUserType = openaiApi.gptRoleUser(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const gptMessages: OT.GptMessage[] = [
                roleSystem,
                roleUser
            ];
            const dirPath = path.join(__dirname, '..', '..', 'log', gptReqBody.contentType);
            await fs.ensureDir(dirPath);
            const filePath = path.join(dirPath, `${gptReqBody.title}.txt`);
            const stringifyMsg = JSON.stringify(gptMessages, null, 2)
            fs.appendFileSync(filePath, JSON.stringify(gptMessages, null, 2), 'utf-8');

            const completion = await openaiApi.startGpt(openaiApi.models.gpt4o, gptMessages);

            fs.appendFileSync(filePath, JSON.stringify(completion, null, 2), 'utf-8');

            const result: string = completion.choices[0].message.content || '';
            res.json(result);
        } catch (e: any) {
            const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
            await outputErrorLog(JSON.stringify('Error fetching book: ' + errorDetails, null, 2));
            res.status(500).json({
                error: 'Failed to Run Gpt of Table Of Contents.',
            });
        } finally {
            await prisma.book.update({
                data: { isGptRunning: false },
                where: {
                    id: id,
                    deleted: false,
                },
            });
        }
    } catch (e) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog(JSON.stringify('Error Delete by ID:  ' + errorDetails, null, 2));
        res.status(500).json({
            error: 'Failed to gpt.',
        });
    }
}

export const runGptIntroduction = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const gptReqBody: OT.ReqBodyGpt = req.body;
        const id = gptReqBody.id;
        try {
            if (!gptReqBody.language) { return res.status(500).json({ message: 'Not founded language' })}
            const userData = await prisma.user.findUnique({
                select: {
                    gptEnabled: true,
                },
                where: {
                    id: user.id,
                }
            })

            if (!userData?.gptEnabled) { return res.status(404).json({ message: 'Not subscribed' }); }

            await prisma.book.update({
                data: { isGptRunning: true },
                where: {
                    id: id,
                    deleted: false,
                },
            });

            const openaiApi: OpenaiApi = new OpenaiApi();
            const roleSystem: OT.RoleSystemType = openaiApi.gptRoleSystem(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const roleUser: OT.RoleUserType = openaiApi.gptRoleUser(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const gptMessages: OT.GptMessage[] = [
                roleSystem,
                roleUser
            ];
            const dirPath = path.join(__dirname, '..', '..', 'log', gptReqBody.contentType);
            await fs.ensureDir(dirPath);
            const filePath = path.join(dirPath, `${gptReqBody.title}.txt`);
            fs.appendFileSync(filePath, JSON.stringify(gptMessages, null, 2), 'utf-8');

            const completion = await openaiApi.startGpt(openaiApi.models.gpt4o, gptMessages);

            fs.appendFileSync(filePath, JSON.stringify(completion, null, 2), 'utf-8');

            const result: string = completion.choices[0].message.content || '';
            res.json(result);
        } catch (e: any) {
            const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
            await outputErrorLog('Error fetching book: ' + errorDetails);
            res.status(500).json({
                error: 'Failed to Run Gpt of Table Of Contents.',
            });
        } finally {
            await prisma.book.update({
                data: { isGptRunning: false },
                where: {
                    id: id,
                    deleted: false,
                },
            });
        }
    } catch (e) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error Delete by ID:  ' + errorDetails);
        res.status(500).json({
            error: 'Failed to gpt.',
        });
    }
}

export const runGptAfterEnd = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const gptReqBody: OT.ReqBodyGpt = req.body;
        const id = gptReqBody.id;
        try {
            if (!gptReqBody.language) { return res.status(500).json({ message: 'Not founded language' })}
            const userData = await prisma.user.findUnique({
                select: {
                    gptEnabled: true,
                },
                where: {
                    id: user.id,
                }
            })

            if (!userData?.gptEnabled) { return res.status(404).json({ message: 'Not subscribed' }); }

            await prisma.book.update({
                data: { isGptRunning: true },
                where: {
                    id: id,
                    deleted: false,
                },
            });

            const openaiApi: OpenaiApi = new OpenaiApi();
            const roleSystem: OT.RoleSystemType = openaiApi.gptRoleSystem(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const roleUser: OT.RoleUserType = openaiApi.gptRoleUser(gptReqBody.contentType, gptReqBody.title, gptReqBody.language);
            const gptMessages: OT.GptMessage[] = [
                roleSystem,
                roleUser
            ];
            const dirPath = path.join(__dirname, '..', '..', 'log', gptReqBody.contentType);
            await fs.ensureDir(dirPath);
            const filePath = path.join(dirPath, `${gptReqBody.title}.txt`);
            fs.appendFileSync(filePath, JSON.stringify(gptMessages, null, 2), 'utf-8');

            const completion = await openaiApi.startGpt(openaiApi.models.gpt4o, gptMessages);

            fs.appendFileSync(filePath, JSON.stringify(completion, null, 2), 'utf-8');

            const result: string = completion.choices[0].message.content || '';
            res.json(result);
        } catch (e: any) {
            const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
            await outputErrorLog('Error fetching book: ' + errorDetails);
            res.status(500).json({
                error: 'Failed to Run Gpt of Table Of Contents.',
            });
        } finally {
            await prisma.book.update({
                data: { isGptRunning: false },
                where: {
                    id: id,
                    deleted: false,
                },
            });
        }
    } catch (e) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error Delete by ID:  ' + errorDetails);
        res.status(500).json({
            error: 'Failed to gpt.',
        });
    }
}

export const runGptCover = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const gptImageReqBody: OT.GptImageReqBody = req.body;
        const id = gptImageReqBody.id;
        try {
            const userData = await prisma.user.findUnique({
                select: {
                    gptEnabled: true,
                },
                where: {
                    id: user.id,
                }
            })

            if (!userData?.gptEnabled) { return res.status(404).json({ message: 'Not subscribed' }); }

            await prisma.book.update({
                data: { isGptRunning: true },
                where: {
                    id: id,
                    deleted: false,
                },
            });

            const openaiApi: OpenaiApi = new OpenaiApi();
            const prompt: string = `Minimalistic design featuring a white background, geometric tech shapes, and a clean font in aqua, with subtle digital accents.`;
            const gptImageReq: OT.GptImageReq = {
                model: 'dall-e-3',
                prompt: prompt,
                size: '1024x1792',
            }
            const result = await openaiApi.generateImageGpt(gptImageReq);

            const filePath = path.join(__dirname, '..', '..', 'log', 'cover', `${gptImageReqBody.title}.txt`);
            const dirPath = path.dirname(filePath);
            await fs.ensureDir(dirPath);
            fs.appendFileSync(filePath, JSON.stringify(result, null, 2), 'utf-8');
            const image_url = (result.data && result.data[0].url) || '';
            fs.appendFileSync(filePath, JSON.stringify(image_url, null, 2), 'utf-8');

            const resImage = await fetch(image_url);
            const contentType = resImage.headers.get('content-type'); // example: "image/jpeg"

            let extension = '';
            if (contentType) {
                if (contentType.includes('image/jpeg')) {
                    extension = '.jpg';
                } else if (contentType.includes('image/png')) {
                    extension = '.png';
                } else if (contentType.includes('image/gif')) {
                    extension = '.gif';
                } else if (contentType.includes('image/webp')) {
                    extension = '.webp';
                } else {
                    extension = '.jpg';
                }
            } else {
                extension = '.jpg';
            }

            // const extension = path.extname(image_url); // e.g.: ".jpg" etc.
            // if (!extension) { throw new Error('The extension was not found'); }

            const directory = path.join(__dirname, '..', 'resources', 'cover', 'userid');
            const fileName = `${crypto.randomBytes(16).toString('hex')}${extension}`;
            const imgFilePath = path.join(directory, fileName);

            const response = await axios({
                url: image_url,
                method: 'GET',
                responseType: 'stream'
            });

            await new Promise((resolve, reject) => {
                const writer = fs.createWriteStream(imgFilePath);
                response.data.pipe(writer);
                writer.on('finish', () => resolve(fileName));
                writer.on('error', reject);
            });
            const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
            const relativePath = `${fullUrl}/resources/cover/userid/${fileName}`;

            res.json(relativePath);
        } catch (e: any) {
            const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
            await outputErrorLog('Error fetching book: ' + errorDetails);
            res.status(500).json({
                error: 'Failed to Run Gpt of Table Of Contents.',
            });
        } finally {
            await prisma.book.update({
                data: { isGptRunning: false },
                where: {
                    id: 'id',
                    deleted: false,
                },
            });
        }
    } catch (e) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error Delete by ID:  ' + errorDetails);
        res.status(500).json({
            error: 'Failed to gpt.',
        });
    }

}

export const uploadCover = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const resultUploadCover: OT.ResultUploadCoverType = {
            message: 'File not found',
            fileName: '',
        }
        if (!req.file) { return res.status(400).send(resultUploadCover); }

        const file = req.file;
        const originalname = file.originalname;
        const fullUrl = `${req.protocol}://${req.get('host')}`;
        const coverImageBase = 'resources/image/userid';
        const fullPath = `${fullUrl}/${coverImageBase}/${user.id}/${file.filename}`;
        resultUploadCover.message = 'File uploaded successfully';
        resultUploadCover.fileName = fullPath;
        const coverImage = await prisma.coverImage.create({
            data: {
                userId: user.id,
                imagePath: fullPath,
                altText: originalname,
            },
        });
        const originalFilePath = file.path;
        const extension = path.extname(originalname);
        const fileWithoutExt = path.basename(file.filename, extension);

        const bwFilePath = path.join(file.destination, `${fileWithoutExt}_bh${extension}`);

        // Back and white processing
        sharp(originalFilePath)
            .grayscale() 
            .toFile(bwFilePath, (err) => {
                if (err) { return res.status(500).json({ error: 'Failed to process image' }); }
                res.status(200).send(coverImage);
            });

    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Failed to upload');
        res.status(500).json({
            error: 'Failed to upload',
        });
    }
}

export const uploadImage = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const resultUploadCover: OT.ResultUploadCoverType = {
            message: 'File not found',
            fileName: '',
        }
        if (!req.file) { return res.status(400).send(resultUploadCover); }

        const file = req.file;
        const fullUrl = `${req.protocol}://${req.get('host')}`;
        const imageBase = 'resources/image/userid';
        const fullPath = `${fullUrl}/${imageBase}/${user.id}/${file.filename}`;
        resultUploadCover.message = 'File uploaded successfully';
        resultUploadCover.fileName = fullPath;
        res.status(200).send(fullPath);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e), 2);
        await outputErrorLog('Failed to upload' + errorDetails);
        res.status(500).json({
            error: 'Failed to upload',
        });
    }
}

export const extractUsage = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const { id } = req.body;
        const bookData = await prisma.book.findUnique({
            select: {
                mdBody: true,
            },
            where: {
                id: id,
                deleted: false,
            },
        });
        if (!bookData) return res.status(404).json({ error: 'Book not found' });

        const extractHeadersAndCodeBlocks = (markdown: string): string => {
            const headerAndCodeRegex = /(^#{1,6} .+)|(```[\s\S]*?```)/gm;
            const matches = markdown.match(headerAndCodeRegex);
            return matches ? matches.join('\n') : '';
        };

        const result = extractHeadersAndCodeBlocks(bookData.mdBody);

        res.json(result);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Failed to extract' + errorDetails);
        res.status(500).json({
            error: 'Failed to extract',
        });
    }
}

export const updateBook = async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const { id } = req.params;
        const bodyId = req.body.id;
        if (id !== bodyId) {
            return res.status(400).json({ error: "ID in params does not match ID in body" });
        }

        const updatedBook = await prisma.book.update({
            data: req.body,
            where: {
                id: id,
                deleted: false,
            },
        });

        const updatedFields = Object.keys(req.body).reduce((result, key) => {
            if (key in updatedBook) {
                result[key] = updatedBook[key as keyof typeof updatedBook];
            }
            return result;
        }, {} as Record<string, any>);

        res.json(updatedFields);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error Update by ID: ' + errorDetails);
        res.status(500).json({
            error: 'Failed to Update by ID',
        });
    }
}

export const deleteBook =  async (req: ET.AuthenticatedRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user || typeof user === 'string') {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const { id } = req.params;

        const updatedBook = await prisma.book.update({
            data: { deleted: true },
            where: {
                id: id
            },
        });
        res.json(updatedBook);

        // If you actually want to delete them
        // const deletedBook = await prisma.book.delete({
        //     where: { id: Number(id) },
        // });
        // res.json(deletedBook);
    } catch (e: any) {
        const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
        await outputErrorLog('Error Delete by ID:  ' + errorDetails);
        res.status(500).json({
            error: 'Failed to Delete by ID',
        });
    }
}