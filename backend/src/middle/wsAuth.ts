import jwt, { JwtPayload } from 'jsonwebtoken';
import { IncomingMessage } from 'http';

const USER_AUTH_SECRET_KEY = process.env.USER_AUTH_SECRET_KEY || 'USER_AUTH_SECRET_KEY';

interface AuthenticatedRequest extends IncomingMessage {
    user?: JwtPayload;
}

interface WebSocketInfo {
    req: AuthenticatedRequest;
    token: string | null;
}

const authenticateWebSocket = (req: any, cb: (authResult: boolean, code?: string, message?: string) => void): void => {
    const secWebSocketProtocol = req.headers['sec-websocket-protocol'];
    let token: string | null = null;

    if (secWebSocketProtocol) {
        // Protocol headers may have multiple values separated by commas, so parsing
        const protocols = secWebSocketProtocol.split(',').map((p: string) => p.trim());
        // Assumes it is sent in the format ['token', 'actual_token']
        token = protocols.length > 1 ? protocols[1] : null; 
    }

    if (!token) {
        return cb(false, '401', 'Unauthorized');
    }

    jwt.verify(token, USER_AUTH_SECRET_KEY, (err, decoded) => {
        if (err) {
            return cb(false, '403', 'Invalid token');
        }
        req.user = decoded as JwtPayload;
        return cb(true, '200', 'ok');
    });
};

export { authenticateWebSocket };