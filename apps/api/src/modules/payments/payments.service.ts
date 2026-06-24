import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentsService {
  providers() {
    return {
      stripe: !!process.env.STRIPE_SECRET_KEY,
      cloudinary: !!process.env.CLOUDINARY_URL,
    };
  }
}
