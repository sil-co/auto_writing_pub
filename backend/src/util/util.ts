import axios from "axios";
import CryptoJS from 'crypto-js';

import fs from 'fs-extra';
import path from 'path';

class Util {
    static getTxtFileNames(directoryPath: string): string[] {
        const files = fs.readdirSync(directoryPath);
        const txtFiles = files
            .filter(file => path.extname(file) === '.txt')
            .map(file => path.basename(file, '.txt'));

        return txtFiles;
    }

    static getYear() {
        const currentYear = new Date().getFullYear();
        return currentYear;
    }

    static encrypt(text: string, secret: string): string {
        return CryptoJS.AES.encrypt(text, secret).toString();
    }

    static decrypt(encryptedStr: string, decryptionKey: string): string {
        const bytes: CryptoJS.lib.WordArray = CryptoJS.AES.decrypt(encryptedStr, decryptionKey);
        return bytes.toString(CryptoJS.enc.Utf8);
    }

    static async sendDiscordNotification(message: string) {
        let WEBHOOK_URL: string = process.env.DISCORD_WEBHOOK_URL || '';
        const discordDecryptionKey: string = process.env.DISCORD_DECRYPTION_KEY || '';
        WEBHOOK_URL = Util.decrypt(WEBHOOK_URL, discordDecryptionKey);

        try {
            const res = await axios.post(WEBHOOK_URL, { content: message });

            if (res.status === 204) {
                console.log('Notification was sent successfully');
            } else {
                console.error('Failed to send notification. Status code: ', res.status);
            }
        } catch (error) {
            console.error('An error occurred while sending the notification', error);
        }
    }

    static getUniqueFileName(filePath: string): string {
        const ext = path.extname(filePath);  
        const baseName = path.basename(filePath, ext);  
        let newFilePath = filePath;
        let counter = 1;

        while (fs.existsSync(newFilePath)) {
            newFilePath = path.join(path.dirname(filePath), `${baseName}_${counter}${ext}`);
            counter++;
        }

        return newFilePath;
    };

    static async setTime(time: number, callback?: () => void): Promise<void> {
        return new Promise(resolve => {
            setTimeout(() => {
                callback && callback();
                resolve();
            }, time)
        })
    }
}

export { Util };