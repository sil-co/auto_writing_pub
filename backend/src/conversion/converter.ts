import showdown from 'showdown';
import { JSDOM } from 'jsdom';
import sharp from 'sharp';
import * as cheerio from 'cheerio';
const htmlToDocx: any = require('html-to-docx');

import fs from 'fs';
import path from 'path';

import hljs from 'highlight.js';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import plaintext from 'highlight.js/lib/languages/plaintext';

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('plaintext', plaintext);

class Converter {
    static async convertHtmlAndAddDom(
        htmlPath: string,
        text: string,
    ) {
        const markdownText = text.replace(/\\n/g, '\n');
        const converter = new showdown.Converter();
        const html = converter.makeHtml(markdownText);
        const fileContent = fs.readFileSync(htmlPath, 'utf-8');
        const dom = new JSDOM(fileContent);
        const document = dom.window.document;
        const divWrapper = document.createElement('div');
        divWrapper.className = 'wrapper page-break';
        divWrapper.innerHTML = html;
        const allWrapper = document.querySelector('.all-wrapper');
        allWrapper?.appendChild(divWrapper);
        fs.writeFileSync(htmlPath, dom.serialize());
    }

    static copyAndCreateHtmlFile(
        newFilePath: string,
        title: string = 'default',
        templatePath: string = '../../output/html/_template.html',
    ) {
        const dir = path.dirname(newFilePath);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        let fileContent = fs.readFileSync(templatePath, 'utf-8');
        fileContent = fileContent.replace(/<title>.*<\/title>/, `<title>${title}</title>`);
        fs.writeFileSync(newFilePath, fileContent);
    }

    static addTitle(
        htmlPath: string,
        title: string
    ) {
        const fileContent = fs.readFileSync(htmlPath, 'utf-8');
        const dom = new JSDOM(fileContent);
        const document = dom.window.document;
        const divWrapper = document.createElement('div');
        divWrapper.className = 'wrapper page-break book-title';
        const titleDiv = document.createElement('div');
        titleDiv.className = 'main-title';
        titleDiv.textContent = title;
        divWrapper.appendChild(titleDiv);
        const allWrapper = document.querySelector('.all-wrapper');
        allWrapper?.insertBefore(divWrapper, allWrapper.firstChild);
        fs.writeFileSync(htmlPath, dom.serialize());
    }

    static addIntroduction(
        htmlPath: string,
        introductionHtml: string,
        afterEndHtmlClassName: string = '.wrapper.page-break.book-title'
    ) {
        const fileContent = fs.readFileSync(htmlPath, 'utf-8');
        const dom = new JSDOM(fileContent);
        const document = dom.window.document;
        const divWrapper = document.createElement('div');
        divWrapper.className = '.wrapper.page-break.introduction';
        const h1Title = document.createElement('h1');
        h1Title.className = 'introduction-title';
        h1Title.textContent = `はじめに`;
        divWrapper.appendChild(h1Title);
        const divIntroWrapper = document.createElement('div');
        divIntroWrapper.className = 'introduction-wrapper'
        divIntroWrapper.innerHTML = introductionHtml;
        divWrapper.appendChild(divIntroWrapper);
        const afterEndHtml = document.querySelector(`.${afterEndHtmlClassName}`);
        afterEndHtml?.insertAdjacentElement('afterend', divWrapper);
        fs.writeFileSync(htmlPath, dom.serialize());
    }

    static addTableOfContents(
        htmlPath: string,
        afterEndHtmlClassName: string = '.wrapper.page-break.introduction'
    ) {
        const fileContent = fs.readFileSync(htmlPath, 'utf-8');
        const dom = new JSDOM(fileContent);
        const document = dom.window.document;
        const divWrapper = document.createElement('div');
        divWrapper.className = 'wrapper page-break table-contents';
        const h2Title = document.createElement('h2');
        h2Title.className = 'table-title';
        h2Title.innerHTML = `<span class="header-h2">目次</span>`;
        divWrapper.appendChild(h2Title);
        const headings = document.querySelectorAll("h1, h2");
        const toc = document.createElement("div");
        toc.className = "toc"; 
        const tocList = document.createElement("ul");

        headings.forEach((heading, index) => {
            const level = heading.tagName.toLowerCase(); 
            const text = heading.textContent?.trim(); 
            const newId = `heading-${level}-${index}`;
            heading.id = newId;

            const listItem = document.createElement("li");
            listItem.style.marginLeft = `${(parseInt(level[1]) - 1) * 50}px`; 

            const link = document.createElement("a");
            link.href = `#${newId}`;
            link.textContent = text || '';

            listItem.appendChild(link);
            tocList.appendChild(listItem);
        });

        toc.appendChild(tocList);
        divWrapper.appendChild(toc);
        const afterEndHtml = document.querySelector(`${afterEndHtmlClassName}`);
        afterEndHtml?.insertAdjacentElement('afterend', divWrapper);
        fs.writeFileSync(htmlPath, dom.serialize());
    }

    static async addCodeCss(
        htmlPath: string,
        outputPath?: string,
    ) {
        const fileContent = fs.readFileSync(htmlPath, 'utf-8');
        const dom = new JSDOM(fileContent);
        const document = dom.window.document;
        const codeBlocks = document.querySelectorAll('pre code');

        codeBlocks.forEach((block) => {
            const code = block.textContent ?? '';
            const language = block.className.split(' ').find(cls => cls.startsWith('language-'));
            let languageName = language ? language.replace('language-', '') : 'plaintext';
            if (!hljs.getLanguage(languageName)) languageName = 'plaintext';
            const highlighted = hljs.highlight(code, { language: languageName }).value;
            block.innerHTML = highlighted;
            block.classList.add('hljs');
        });

        const highlightedHtml = document.documentElement.outerHTML;

        if (outputPath) fs.writeFileSync(outputPath, highlightedHtml, 'utf-8');

        return highlightedHtml;
    }

    static async addStyleTag(
        htmlPath: string,
        cssUrls: string[],
        outputPath?: string,
    ) {
        const fileContent = fs.readFileSync(htmlPath, 'utf-8');
        const dom = new JSDOM(fileContent);
        const document = dom.window.document;

        for (const cssUrl of cssUrls) {
            const response = await fetch(cssUrl);
            const cssText = await response.text();
            const styleElement = document.createElement('style');
            styleElement.textContent = cssText;
            document.head.appendChild(styleElement);
        }

        const html = document.documentElement.outerHTML;

        if (outputPath) fs.writeFileSync(outputPath, html, 'utf-8');

        return html;
    }

    static async convertToGrayscale(inputPath: string, outputPath: string) {
        await sharp(inputPath)
            .greyscale()  
            .toFile(outputPath);
    }

    static extractHtmlForDocx(
        htmlPath: string,
        outputPath: string,
    ) {
        const html = fs.readFileSync(htmlPath, 'utf8');
        const $ = cheerio.load(html);

        const newHtml = cheerio.load('<html lang="ja"><head></head><body></body></html>');
        const newHead = newHtml('head');
        const newBody = newHtml('body');
        const allWrapper = $('<div id="all-wrapper"></div>');

        const headToExtract = [
            'html head meta',
            'html head title',
            'html head style',
        ];
        const bodyToExtract = [
            'img.cover-img',
        ];

        headToExtract.forEach((selector) => {
            const element = $(selector);
            if (element.length > 0) {
                newHead.append(element.clone());
            }
        });

        bodyToExtract.forEach((selector) => {
            const element = $(selector);
            if (element.length > 0) {
                allWrapper.append(element.clone());
            }
        });

        $('div.wrapper').each((_, wrapper) => {
            const wrapperElement = $(wrapper);
            const childEle = wrapperElement.find('h1, h2, h3, div.hljs').clone();
            const h1Element = wrapperElement.find('> h1');
            const h2Element = wrapperElement.find('> h2');
            const h3Element = wrapperElement.find('> h3');
            const hljsElement = wrapperElement.find('> div.hljs');

            
            if (childEle.length > 0) {
                const wrapperCopy = $('<div></div>').addClass(wrapperElement.attr('class')).attr('id', wrapperElement.attr('id'));
                const tableElement = wrapperElement.find('div.toc');
                wrapperCopy.append(childEle);
                if (tableElement.length > 0) {
                    wrapperCopy.append(tableElement);
                }
                allWrapper.append(wrapperCopy);
            }
        });
        newBody.append(allWrapper);
        const htmlContent = newHtml.html() || '';
        fs.writeFileSync(outputPath, htmlContent, 'utf8');
    }

    static async convertDocx(
        htmlPath: string,
        outputPath: string,
        imgClassName: string = 'cover-img',
    ) {
        const fileContent = fs.readFileSync(htmlPath, 'utf-8');
        const dom = new JSDOM(fileContent);
        const document = dom.window.document;
        const imgElement = document.querySelector(`img.${imgClassName}`) as HTMLImageElement;
        if (imgElement) {
            const imgSrcPath = path.resolve(path.dirname(htmlPath), imgElement.src);
            const imageBuffer = fs.readFileSync(imgSrcPath);
            const imageBase64 = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;
            imgElement.src = imageBase64;
        }
        const updatedHtml = dom.serialize();
        const docxBuffer = await htmlToDocx(updatedHtml);
        fs.writeFileSync(outputPath, docxBuffer);
    }
}

export {
    Converter
}
