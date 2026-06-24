import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async approveSeller(id: string) {
    const seller = await this.prisma.sellerProfile.update({
      where: { id },
      data: { status: 'APPROVED' },
    }).catch(() => null);
    if (!seller) throw new NotFoundException('Seller not found');
    return seller;
  }

  async rejectSeller(id: string) {
    const seller = await this.prisma.sellerProfile.update({
      where: { id },
      data: { status: 'REJECTED' },
    }).catch(() => null);
    if (!seller) throw new NotFoundException('Seller not found');
    return seller;
  }

  async approveProduct(id: string) {
    const product = await this.prisma.product.update({
      where: { id },
      data: { approvalStatus: 'APPROVED' },
    }).catch(() => null);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async rejectProduct(id: string) {
    const product = await this.prisma.product.update({
      where: { id },
      data: { approvalStatus: 'REJECTED' },
    }).catch(() => null);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }
}
