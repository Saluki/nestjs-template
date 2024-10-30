import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { JwtPayload } from '../../auth/types/index';

export const getCurrentUserId = createParamDecorator(
    (_: undefined, context: ExecutionContext): number => {
        const request: { user: JwtPayload } = context
            .switchToHttp()
            .getRequest();

        const user = request.user;

        return user.sub;
    }
);
