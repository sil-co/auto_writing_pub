import WebSocket, { WebSocketServer } from "ws";
import { IncomingMessage } from "http";
import internal from "stream";

import { handleWsMdBody } from '../controllers/wsController';

const wss = new WebSocketServer({ noServer: true });

export const handleWebSocketRoutes = (request: IncomingMessage, socket: internal.Duplex, head: Buffer) => {
    switch (request.url) {
        case '/book/gpt/mdbody': {
            wss.handleUpgrade(request, socket, head, async (ws: WebSocket) => {
                await handleWsMdBody(ws);
            });
            break;
        }
        case '/book/gpt/test': {
            wss.handleUpgrade(request, socket, head, (ws) => {
                wss.emit('connection', ws, request);
            });
            break;
        }
        default: {
            socket.destroy();
            break;
        }
    }
};