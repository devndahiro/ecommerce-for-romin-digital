import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, items: { productId: string; quantity: number }[]) {
    const products = await this.prisma.product.findMany({
      where: { id: { in: items.map((i) => i.productId) }, approvalStatus: 'APPROVED' },
    });
    const map = new Map(products.map((p) => [p.id, p] as const));
    let total = 0;
    const orderItems = items.map((i) => {
      const p = map.get(i.productId);
      if (!p) throw new NotFoundException(`Product ${i.productId} not found or not approved`);
      const unitPrice = Number(p.price);
      total += unitPrice * i.quantity;
      return { productId: i.productId, quantity: i.quantity, unitPrice };
    });

    const order = await this.prisma.order.create({
      data: {
        customerId: userId,
        totalPrice: total,
        paymentStatus: 'PENDING',
        shippingStatus: 'PENDING',
        items: {
          create: orderItems,
        },
      },
      include: { items: true },
    });
    return order;
  }

  async listByUser(userId: string) {
    return this.prisma.order.findMany({ where: { customerId: userId }, include: { items: true } });
  }

  async detailForUser(userId: string, id: string) {
    const order = await this.prisma.order.findUnique({ where: { id }, include: { items: true } });
    if (!order) throw new NotFoundException('Order not found');
    if (order.customerId !== userId) throw new ForbiddenException('Not your order');
    return order;
  }
}
