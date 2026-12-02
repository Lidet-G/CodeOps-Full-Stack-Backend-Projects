import { Body, Controller, Post } from '@nestjs/common';
import { CreatePaymentDto } from './create-payment.dto';

@Controller({ path: 'payments', version: '1' })
export class PaymentsController {
  @Post('validate-amount')
  validateAmount(@Body() body: CreatePaymentDto) {
    // This small endpoint demonstrates the reusable santim validator.
    return { amountSantim: body.amountSantim, valid: true };
  }
}
