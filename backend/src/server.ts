import 'dotenv/config';
import { IncomingMessage } from 'http';
import internal from 'stream';

import { outputErrorLog } from './util/logger';
import { authenticateWebSocket } from './middle/wsAuth';
import { handleWebSocketRoutes } from './routes/wsRoutes';
import app from './app';

class Server {
    constructor() { }

    runServer() {
        const PORT = process.env.PORT || 5000;
        const server = app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

        server.on('upgrade', (request: IncomingMessage, socket: internal.Duplex, head: Buffer) => {
            authenticateWebSocket(request, (authResult, code, message) => {
                if (!authResult) {
                    socket.write(`HTTP/1.1 ${code} ${message}\r\n\r\n`);
                    socket.destroy();
                    return;
                }
                handleWebSocketRoutes(request, socket, head);
            });
        });
    }
}

try {
    const server = new Server();
    server.runServer();
} catch (e) {
    const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
    outputErrorLog('Server error: ' + errorDetails);
}

process.on('unhandledRejection', (reason, promise) => {
    const errorDetails = JSON.stringify(reason, Object.getOwnPropertyNames(reason));
    outputErrorLog('Unhandled Rejection:' + errorDetails);
});

process.on('uncaughtException', (e) => {
    const errorDetails = JSON.stringify(e, Object.getOwnPropertyNames(e));
    outputErrorLog('Uncaught Exception:' + errorDetails);
});
