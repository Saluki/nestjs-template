import { SetMetadata } from '@nestjs/common';

export const PUBLIC = () => SetMetadata('isPublic', true);
