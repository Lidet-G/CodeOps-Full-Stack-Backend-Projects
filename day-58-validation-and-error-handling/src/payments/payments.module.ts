import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { IsSantimConstraint } from '../common/validators/is-santim.constraint';

@Module({
  controllers: [PaymentsController],
  providers: [IsSantimConstraint],
})
export class PaymentsModule {}
