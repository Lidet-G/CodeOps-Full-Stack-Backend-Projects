import { Validate } from 'class-validator';
import { IsSantimConstraint } from '../common/validators/is-santim.constraint';

export class CreatePaymentDto {
  @Validate(IsSantimConstraint)
  amountSantim!: number;
}
