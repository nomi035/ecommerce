import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

@Injectable()
export class PaymentService {
    private stripe: Stripe;

    constructor(private configService: ConfigService) {
        this.stripe = new Stripe(this.configService.get<string>('STRIPE_SECRET_KEY'), {
            apiVersion: '2022-11-15' as any,
        });
    }

    async createPaymentIntent(amount: number, currency: string = 'usd') {
        try {
            const paymentIntent = await this.stripe.paymentIntents.create({
                amount: Math.round(amount * 100), // Stripe expects amount in cents
                currency,
            });
            return {
                clientSecret: paymentIntent.client_secret,
            };
        } catch (error) {
            throw error;
        }
    }
}
