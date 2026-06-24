import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async listPublic(q?: string) {
    return this.prisma.product.findMany({
      where: {
        approvalStatus: 'APPROVED',
        seller: { status: 'APPROVED' },
        ...(q ? { name: { contains: q, mode: 'insensitive' } } : {}),
      },
      include: { seller: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async detailPublic(id: string) {
    const product = await this.prisma.product.findFirst({
      where: { id, approvalStatus: 'APPROVED', seller: { status: 'APPROVED' } },
      include: { seller: true },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async createBySeller(userId: string, dto: CreateProductDto) {
    const seller = await this.prisma.sellerProfile.findUnique({ where: { userId } });
    if (!seller || seller.status !== 'APPROVED') throw new ForbiddenException('Seller not approved');
    const product = await this.prisma.product.create({
      data: {
        sellerId: seller.id,
        name: dto.name,
        description: dto.description,
        price: dto.price,
        images: dto.images || [],
        category: dto.category || 'general',
        condition: dto.condition,
        stock: dto.stock ?? 0,
        approvalStatus: 'PENDING',
      },
    });
    return product;
  }

  async updateBySeller(userId: string, id: string, dto: UpdateProductDto) {
    const seller = await this.prisma.sellerProfile.findUnique({ where: { userId } });
    if (!seller || seller.status !== 'APPROVED') throw new ForbiddenException('Seller not approved');
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product || product.sellerId !== seller.id) throw new ForbiddenException('Not your product');
    const updated = await this.prisma.product.update({
      where: { id },
      data: {
        name: dto.name ?? product.name,
        description: dto.description ?? product.description,
        price: dto.price ?? product.price,
        images: dto.images ?? product.images,
        category: dto.category ?? product.category,
        condition: dto.condition ?? product.condition,
        stock: dto.stock ?? product.stock,
        approvalStatus: 'PENDING',
      },
    });
    return updated;
  }
}
