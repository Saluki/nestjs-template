import { Inject, Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../../../generated/prisma/client.js';
import { Service } from '../../tokens.js';
import type { Config } from '../model/index.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {

    public constructor(@Inject(Service.CONFIG) config: Config) {
        super({
            adapter: new PrismaPg({ connectionString: config.DATABASE_URL })
        });
    }

    public async onModuleInit() {
        await this.$connect();
    }

    public async onModuleDestroy() {
        await this.$disconnect();
    }

}
