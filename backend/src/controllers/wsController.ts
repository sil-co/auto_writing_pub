import fs from 'fs-extra';
import WebSocket from "ws";

import path from 'path';

import { outputErrorLog } from '../util/logger';
import OpenaiApi from '../api/openai/openai';
import * as OT from '../types/openaiTypes';
import { prisma } from '../api/db/prisma';
import { Util } from '../util/util';

export const handleWsMdBody = async (ws: WebSocket) => {
    let isStopRequested: boolean = false;
    ws.on('message', async (message: WebSocket.RawData) => {
        console.log('message connection.');

        const wsReqGpt: OT.WSReqGptType = JSON.parse(message.toString());
        const id = wsReqGpt.id;

        if (wsReqGpt.action === 'stop') {
            isStopRequested = true;
            return;
        }

        try {
            if (!wsReqGpt.language) { throw new Error('Language is required.'); }
            const openaiApi: OpenaiApi = new OpenaiApi();

            await prisma.book.update({
                data: { isGptRunning: true },
                where: {
                    id: id,
                    deleted: false,
                },
            });

            await prisma.book.update({
                data: { temporaryGpt: '' },
                where: {
                    id: id,
                    deleted: false,
                },
            });

            if (!wsReqGpt.reqMarkdown) { throw new Error('Markdown is required.'); }
            const { tocObjs, separatorCount } = openaiApi.readLineMarkdown(wsReqGpt.reqMarkdown);
            if (separatorCount < 1) { throw new Error('Markdown is required.'); }

            const filePath = path.join(__dirname, '..', '..', 'log', 'mdbody', `${wsReqGpt.title}.txt`);
            const dirPath = path.dirname(filePath);
            await fs.ensureDir(dirPath);
            fs.appendFileSync(filePath, JSON.stringify(tocObjs, null, 2));

            const roleSystem: OT.RoleSystemType = openaiApi.gptRoleSystem(wsReqGpt.contentType, wsReqGpt.title, wsReqGpt.language);

            let currentCount: number = 0;
            const runGptEachSeparator = async (tocObj: OT.TocObjType): Promise<void> => {
                if (isStopRequested) { throw new Error('GPT Stop Action Received.'); }
                currentCount++;
                const roleUser: OT.RoleUserType = openaiApi.gptRoleUserForMdBody(tocObj, wsReqGpt);
                const gptMessages: OT.GptMessage[] = [
                    roleSystem,
                    roleUser
                ];
                const dirPath = path.dirname(filePath);
                await fs.ensureDir(dirPath);
                fs.appendFileSync(filePath, JSON.stringify(gptMessages, null, 2));
                const completion = await openaiApi.startGpt(openaiApi.models.gpt4o, gptMessages);
                fs.appendFileSync(filePath, JSON.stringify(completion, null, 2));
                const gptResult: string = '\n' + (completion.choices[0].message.content || '');

                const currentBook = await prisma.book.findUnique({
                    select: {
                        temporaryGpt: true,
                    },
                    where: {
                        id: id,
                        deleted: false,
                    },
                });
                const updateGpt: string = `${(currentBook?.temporaryGpt || '')}${gptResult}`;
                await prisma.book.update({
                    data: { temporaryGpt: updateGpt },
                    where: {
                        id: id,
                        deleted: false,
                    },
                });

                const gptProgress = `${currentCount}/${separatorCount}`;
                await prisma.book.update({
                    data: { gptProgress: gptProgress },
                    where: {
                        id: id,
                        deleted: false,
                    },
                });

                // Send progress to the client via WebSocket
                ws.send(JSON.stringify({ gptProgress, gptResult }));

                for (const child of tocObj.children) {
                    await Util.setTime(1000);
                    await runGptEachSeparator(child);
                }

                // What to do if the connections is lost midway
                if (ws.readyState !== WebSocket.OPEN) {
                    await outputErrorLog('WebSocket connection closed unexpectedly');
                    throw new Error('WebSocket connection closed unexpectedly');
                }
            }

            for (const tocObj of tocObjs) {
                await Util.setTime(1000);
                await runGptEachSeparator(tocObj);
            }
            ws.send(JSON.stringify({ status: 'finished' }));
        } catch (error: any) {
            console.error(error);
            const filePath = path.join(__dirname, '..', '..', 'log', 'error', `${wsReqGpt.title}.txt`);
            const dirPath = path.dirname(filePath);
            await fs.ensureDir(dirPath);
            fs.appendFileSync(filePath, JSON.stringify(error, null, 2));
        } finally {
            ws.close();
            isStopRequested = false;
            await prisma.book.update({
                data: { isGptRunning: false },
                where: {
                    id: id,
                    deleted: false,
                },
            });
        }
    });
}

export const handleWsTest = (ws: WebSocket) => {
    ws.on('message', (message: string) => {
        console.log('Received message in /book/gpt/test:', message);
    });
};
