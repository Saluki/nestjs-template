import { PickType } from '@nestjs/swagger';
import { PassengerData } from './passenger.data.js';

export class PassengerInput extends PickType(PassengerData, ['firstName', 'lastName'] as const) {}
