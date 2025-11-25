import fs from 'fs';
import readline from 'readline';

import OpenAI from "openai";
import CryptoJS from 'crypto-js';
import 'dotenv/config';

import * as OT from '../../types/openaiTypes';
import { i18next } from '../../i18n/i18n';

class OpenaiApi {
    private openaiApiKey: string = process.env.OPENAI_API_KEY || '';
    private openAi: OpenAI;

    public models: {
        gpt4o: OT.GptModel;
        gpt4omini: OT.GptModel;
    };

    constructor() {
        if (!this.openaiApiKey) throw new Error('OpenAI API Key or Secret not found');
        this.openAi = new OpenAI({ apiKey: this.openaiApiKey });
        this.models = {
            gpt4o: 'gpt-5',
            gpt4omini: 'gpt-5-mini'
        };
    }

    async startGpt(
        model: OT.GptModel,
        messages: OT.GptMessage[],
    ): Promise<OpenAI.Chat.Completions.ChatCompletion> {
        const completion = await this.openAi.chat.completions.create({
            model: model,
            messages: messages,
        });
        return completion;
    }

    async generateImageGpt(
        gptImageReq: OT.GptImageReq,
    ): Promise<OpenAI.Images.ImagesResponse> {
        const response = await this.openAi.images.generate({
            model: gptImageReq.model,
            prompt: gptImageReq.prompt,
            n: 1,
            size: gptImageReq.size,
        });
        return response;
    }

    encrypt(text: string, secret: string): string {
        return CryptoJS.AES.encrypt(text, secret).toString();
    }

    decrypt(ciphertext: string, secret: string): string {
        const bytes: CryptoJS.lib.WordArray = CryptoJS.AES.decrypt(ciphertext, secret);
        return bytes.toString(CryptoJS.enc.Utf8);
    }

    async readLinesAndTrim(filepath: string): Promise<string[]> {
        const lines = [];
        const rl = readline.createInterface({
            input: fs.createReadStream(filepath),
            output: process.stdout,
            terminal: false
        });
        for await (const line of rl) {
            const trimmedLine = line.trim();
            lines.push(trimmedLine);
        }
        return lines;
    }

    gptRoleSystem(contentType: OT.ContentType, title: string, lng: string): OT.RoleSystemType {
        switch (contentType) {
            case 'toc': {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                }
            }
            case 'mdBody': {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                    
                };
            }
            case 'mdUsage': {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                };
            }
            case 'summary': {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                };
            }
            case 'cover': {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                };
            }
            case 'introduction': {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                };
            }
            case 'afterEnd': {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                };
            }
            default: {
                return {
                    role: "system",
                    content: `${i18next.t('gptSystemContent', { title, lng })}`,
                };
            }
        }
    }

    gptRoleUser(contentType: OT.ContentType, title: string, lng: string): OT.RoleUserType {
        switch (contentType) {
            case 'toc': {
                return {
                    role: "user",
                    content: `${i18next.t('gptTocUserContent', { title, lng })}`,
                }
            }
            case 'mdBody': {
                return {
                    role: "user",
                    content: ``,
                };
            }
            case 'mdUsage': {
                return {
                    role: "user",
                    content: ``,
                };
            }
            case 'summary': {
                const result: OT.RoleUserType = {
                    role: "user",
                    content: `${i18next.t('gptSummaryUserContent', { title, lng })}`,
                };
                return result;
            }
            case 'cover': {
                return {
                    role: "user",
                    content: `${i18next.t('gptCoverUserContent', { title, lng })}`,
                };
            }
            case 'introduction': {
                return {
                    role: "user",
                    content: `${i18next.t('gptIntroductionUserContent', { title, lng })}`,
                };
            }
            case 'afterEnd': {
                return {
                    role: "user",
                    content: `${i18next.t('gptAfterEndUserContent', { title, lng })}`,
                };
            }
            default: {
                return {
                    role: "user",
                    content: ``,
                };
            }
        }
    }

    gptRoleUserForMdBody(tocObj: OT.TocObjType, gptReqBody: OT.ReqBodyGpt): OT.RoleUserType {
        const { title, separator, children }: OT.TocObjType = tocObj;
        let roleUser: OT.RoleUserType = {
            role: 'user',
            content: '',
        }
        if (children.length > 0) {
            switch (separator) {
                case 'chapter': {
                    roleUser.content = i18next.t('gptUserContentHaveChildren', { title, hashAndTitle: `# ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'section': {
                    roleUser.content = i18next.t('gptUserContentHaveChildren', { title, hashAndTitle: `## ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'subsection': {
                    roleUser.content = i18next.t('gptUserContentHaveChildren', { title, hashAndTitle: `### ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'division': {
                    roleUser.content = i18next.t('gptUserContentHaveChildren', { title, hashAndTitle: `#### ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'subdivision': {
                    roleUser.content = i18next.t('gptUserContentHaveChildren', { title, hashAndTitle: `##### ${title}`, lng: gptReqBody.language });
                    break;
                }
            }
        } else {
            switch (separator) {
                case 'chapter': {
                    roleUser.content = i18next.t('gptUserContent', { title, hashAndTitle: `# ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'section': {
                    roleUser.content = i18next.t('gptUserContent', { title, hashAndTitle: `## ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'subsection': {
                    roleUser.content = i18next.t('gptUserContent', { title, hashAndTitle: `### ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'division': {
                    roleUser.content = i18next.t('gptUserContent', { title, hashAndTitle: `#### ${title}`, lng: gptReqBody.language });
                    break;
                }
                case 'subdivision': {
                    roleUser.content = i18next.t('gptUserContent', { title, hashAndTitle: `#### ${title}`, lng: gptReqBody.language });
                }
            }
        }
        return roleUser;
    }

    getTocMd(tocObj: OT.TocObjType): string {
        const { title, separator, children }: OT.TocObjType = tocObj;
        let tocMd: string = '';
        switch (separator) {
            case 'chapter': {
                tocMd = `# ${title}\n`;
                break;
            }
            case 'section': {
                tocMd = `## ${title}\n`;
                break;
            }
            case 'subsection': {
                tocMd = `### ${title}\n`;
                break;
            }
            case 'division': {
                tocMd = `#### ${title}\n`;
                break;
            }
            case 'subdivision': {
                tocMd = `##### ${title}\n`;
                break;
            }
        }
        for (const child of children) {
            tocMd = this.getTocMd(child);
        }
        return tocMd
    }

    readLineMarkdown(reqMarkdown: string): { tocObjs: OT.TocObjType[], separatorCount: number } {
        let separatorCount = 0;
        let chapterCount = -1;
        let sectionCount = -1;
        let subsectionCount = -1;
        let tocObjs: OT.TocObjType[] = [];
        const lines = reqMarkdown.split('\n').map(line => line.trim());
        lines.forEach((line, index) => {
            if (line.startsWith('# ')) {
                chapterCount++;
                const chapterTitle = line.replace('# ', '').trim();
                tocObjs.push({
                    separator: 'chapter',
                    title: chapterTitle,
                    children: [],
                });
                sectionCount = -1;
                subsectionCount = -1
                separatorCount++;
            } else if (line.startsWith('## ')) {
                sectionCount++;
                const sectionTitle = line.replace('## ', '').trim();
                tocObjs[chapterCount].children.push({
                    separator: 'section',
                    title: sectionTitle,
                    children: [],
                });
                subsectionCount = -1;
                separatorCount++;
            } else if (line.startsWith('### ')) {
                subsectionCount++;
                const subsectionTitle = line.replace('### ', '').trim();
                tocObjs[chapterCount].children[sectionCount].children.push({
                    separator: 'subsection',
                    title: subsectionTitle,
                    children: [],
                });
                separatorCount++;
            }
        });
        return { tocObjs, separatorCount };
    }

    generateGptMessage(
        reqBodyGpt: OT.ReqBodyGpt,
        roleSystem: OT.RoleSystemType
    ): OT.GptMessage[] {
        let gptMessages: OT.GptMessage[] = [];
        switch (reqBodyGpt.contentType) {
            case 'toc': {
                gptMessages = [
                    roleSystem,
                    {
                        role: "user",
                        content: `${i18next.t('gptTocUserContent', { title: reqBodyGpt.title, lng: reqBodyGpt.language })}`
                    }
                ];
                return gptMessages;
            }
            case 'mdBody': {
                gptMessages = [
                    roleSystem,
                    {
                        role: "user",
                        content: ``
                    }
                ];
                return gptMessages;
            }
            case 'mdUsage': {
                return gptMessages;
            }
            case 'summary': {
                return gptMessages;
            }
            case 'cover': {
                return gptMessages;
            }
            default: {
                return gptMessages;
            }
        }
    }
}

export default OpenaiApi;
