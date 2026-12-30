import { Module } from '@nestjs/common';

import { CommonModule } from '../common/index.js';
import { PassengerController } from './controller/index.js';
import { PassengerService } from './service/index.js';

@Module({
    imports: [
        CommonModule,
    ],
    providers: [
        PassengerService
    ],
    controllers: [
        PassengerController
    ],
    exports: []
})
export class PassengerModule { }
