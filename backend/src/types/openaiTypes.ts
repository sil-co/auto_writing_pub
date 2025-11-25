
export type GptModel = "gpt-5" | "gpt-5-mini";

export type GptMessage = {
    role: "system" | "user" | "assistant";
    content: string;
}

export type RoleSystemType = {
    role: 'system';
    content: string;
}

export type RoleUserType = {
    role: 'user';
    content: string;
}

export type ContentType = 'toc' | 'mdBody' | 'mdUsage' | 'cover' | 'summary' | 'introduction' | 'afterEnd';

export type language = 'bn' | 'de' | 'en' | 'es' | 'fr' | 'hi' | 'id' | 'ja' | 'ko' | 'pt' | 'ru' | 'zh';

export type ReqBodyGpt = {
    id: string;
    title: string;
    model?: GptModel;
    contentType: ContentType;
    reqMarkdown?: string;
    language: language;
}

export interface WSReqGptType extends ReqBodyGpt {
    action?: 'run' | 'stop';
    count: number;
}

export type TocObjType = {
    separator: 'chapter' | 'section' | 'subsection' | 'division' | 'subdivision';
    title: string;
    children: TocObjType[];
};

export interface GptImageReq {
    model: "dall-e-3" | "dall-e-2";
    prompt: string;
    size: "1024x1024" | "1024x1792" | "1792x1024";
    n?: 1;
}

export interface GptDalle3 {
    model: "dall-e-3";
    prompt: string;
    size: "1024x1024" | "1024x1792" | "1792x1024";
    n?: 1;
}

export interface GptDalle2 {
    model: "dall-e-2";
    prompt: string;
    size: "1024x1024";
    n?: 1;
}

export interface GptImageReqBody extends GptImageReq {
    id: string;
    title: string;
    contentType: ContentType;
}

export interface ResultUploadCoverType {
    message: string;
    fileName: string;
}
