import { Module } from '@nestjs/common';
import { SellerApplicationsService } from './seller-applications.service';
import { SellerApplicationsController } from './seller-applications.controller';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [SellerApplicationsService],
  controllers: [SellerApplicationsController],
})
export class SellerApplicationsModule {}
