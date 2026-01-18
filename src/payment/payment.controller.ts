import { Controller, Post, Body } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Payment')
@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService) { }

    @Post('create-intent')
    @ApiOperation({ summary: 'Create a Stripe Payment Intent' })
    async createPaymentIntent(@Body() body: { amount: number; currency?: string }) {
        return this.paymentService.createPaymentIntent(body.amount, body.currency);
    }
}
