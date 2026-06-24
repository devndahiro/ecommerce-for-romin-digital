import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, body: { productId: string; rating: number; comment?: string }) {
    // Ensure user has an order for this product (very naive check)
    const hasOrder = await this.prisma.orderItem.findFirst({
      where: { productId: body.productId, order: { customerId: userId } },
    });
    if (!hasOrder) throw new BadRequestException('You must purchase the product before reviewing');

    return this.prisma.review.create({
      data: {
        userId,
        productId: body.productId,
        rating: body.rating,
        comment: body.comment || '',
      },
    });
  }

  async listForProduct(productId: string) {
    return this.prisma.review.findMany({ where: { productId } });
  }
}
