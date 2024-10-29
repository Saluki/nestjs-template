import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { CommonModule } from './common';

import { AtGuard } from './common/guards';
import { PassengerModule } from './passenger/passenger.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
    imports: [
        CommonModule,
        PassengerModule,

        ConfigModule.forRoot({ isGlobal: true }),
        AuthModule,
        PrismaModule,
    ],
    providers: [
        {
            provide: APP_GUARD,
            useClass: AtGuard,
        },
    ],
})
export class ApplicationModule {}
