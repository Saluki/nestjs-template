import { Module } from '@nestjs/common';

import { CommonModule } from './common/index.js';
import { PassengerModule } from './passenger/passenger.module.js';

@Module({
    imports: [
        CommonModule,
        PassengerModule
    ]
})
export class ApplicationModule {}
