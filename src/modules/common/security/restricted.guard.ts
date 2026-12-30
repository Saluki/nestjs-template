import { CanActivate, ExecutionContext, Inject, Injectable } from '@nestjs/common';
import type { FastifyRequest } from 'fastify';

import { Role, Service } from '../../tokens.js';
import type { Config } from '../model/index.js';
import { extractTokenPayload } from './security-utils.js';

@Injectable()
export class RestrictedGuard implements CanActivate {

    public constructor(
        @Inject(Service.CONFIG)
        private readonly config: Config
    ) {}

    public canActivate(context: ExecutionContext): boolean {

        const payload = extractTokenPayload(context.switchToHttp().getRequest<FastifyRequest>(), this.config);
        if (!payload) {
            return false;
        }

        return (payload.role === Role.RESTRICTED);
    }

}
