import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import type { CreateOrderDto } from './create-order.dto';

@ValidatorConstraint({ name: 'scheduledNeedsTime', async: false })
export class ScheduledNeedsTime implements ValidatorConstraintInterface {
  validate(scheduledFor: unknown, args: ValidationArguments): boolean {
    const dto = args.object as CreateOrderDto;
    if (!dto.isScheduled) return true;
    return scheduledFor instanceof Date && scheduledFor.getTime() > Date.now();
  }

  defaultMessage(): string {
    return 'scheduledFor must be a future time when isScheduled is true';
  }
}
