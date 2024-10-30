import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
    extends PrismaClient
    implements OnModuleDestroy, OnModuleInit
{
    public constructor() {
        super({
            datasources: {
                db: {
                    url: 'postgresql://postgres:1234@localhost:5435/nestjstemplate?schema=public',
                },
            },
        });
    }

    public async onModuleInit() {
        await this.$connect();
    }

    public async onModuleDestroy() {
        await this.$disconnect();
    }
}
