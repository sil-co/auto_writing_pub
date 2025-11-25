const fs = require('fs-extra');
const path = require('path');

export const outputErrorLog = async (logMessage: string) => {
    const currentDate = new Date();
    const year = currentDate.getFullYear(); 
    const month = String(currentDate.getMonth() + 1).padStart(2, '0'); 
    const day = String(currentDate.getDate()).padStart(2, '0'); 

    const logDir = path.join(__dirname, '..', '..', 'log', 'error', year.toString());
    await fs.ensureDir(logDir);
    const logFile = path.join(logDir, `${year}-${month}-${day}.log`);
    await fs.appendFile(logFile, logMessage, 'utf-8');
}
