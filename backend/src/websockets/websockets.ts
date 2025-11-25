import WebSocket, { WebSocketServer } from "ws";

export default class GptWebSocket {
    constructor() {
        const wss = new WebSocketServer({ noServer: true });

        wss.on('connection', (ws) => {
            ws.on('message', (message) => {
                console.log('received: %s', message);
            });

            ws.send('WebSocket connection established');
        });
    }


}