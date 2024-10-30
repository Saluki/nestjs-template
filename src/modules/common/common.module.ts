import { Global, Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';

import { HealthController } from './controller';
import { LogInterceptor } from './flow';
import { configProvider, LoggerService } from './provider';

@Global()
@Module({
    imports: [TerminusModule],
    providers: [configProvider, LoggerService, LogInterceptor],
    exports: [configProvider, LoggerService, LogInterceptor],
    controllers: [HealthController],
})
export class CommonModule {}
