import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSellerApplicationDto } from './dto/create-seller-application.dto';

@Injectable()
export class SellerApplicationsService {
  constructor(private prisma: PrismaService) {}

  async apply(userId: string, dto: CreateSellerApplicationDto) {
    const existing = await this.prisma.sellerProfile.findUnique({ where: { userId } });
    if (existing) throw new BadRequestException('Seller application already exists');
    return this.prisma.sellerProfile.create({
      data: {
        userId,
        shopName: dto.shopName,
        documents: dto.documents || {},
        status: 'PENDING',
      },
    });
  }

  async getMyApplication(userId: string) {
    const profile = await this.prisma.sellerProfile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('No application');
    return profile;
  }
}
