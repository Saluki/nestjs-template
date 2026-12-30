import type { FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';

import { Role } from '../../tokens.js';
import type { Config } from '../model/index.js';

export function extractTokenPayload(request: FastifyRequest, config: Config): { role: Role } | null {

    const header = request.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return null;
    }

    const [, tokenChunk] = header.split(' ');
    if (!tokenChunk) {
        return null;
    }

    try {

        const payload = jwt.verify(tokenChunk, config.JWT_SECRET, {
            algorithms: ['HS256'],
            issuer: config.JWT_ISSUER
        });

        if (typeof payload === 'string') {
            return null;
        }

        return payload as { role: Role };

    }
    catch {
        return null;
    }
}
