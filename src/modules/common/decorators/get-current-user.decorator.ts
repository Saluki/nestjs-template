import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { JwtPayload, JwtPayloadWithRt } from 'src/modules/auth/types';

export const getCurrentUser = createParamDecorator(
    (data: keyof JwtPayloadWithRt | undefined, context: ExecutionContext) => {
        const request: { user: JwtPayload } = context
            .switchToHttp()
            .getRequest();

        if (!data) return request.user;

        return request.user[data] as JwtPayload[keyof JwtPayload];
    }
);
