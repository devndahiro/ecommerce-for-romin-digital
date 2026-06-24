import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SellerApplicationsService } from './seller-applications.service';
import { CreateSellerApplicationDto } from './dto/create-seller-application.dto';

@Controller('seller-applications')
@UseGuards(JwtAuthGuard)
export class SellerApplicationsController {
  constructor(private readonly sellerApplicationsService: SellerApplicationsService) {}

  @Post()
  async apply(@Req() req: any, @Body() dto: CreateSellerApplicationDto) {
    return this.sellerApplicationsService.apply(req.user.id, dto);
  }

  @Get('me')
  async myApplication(@Req() req: any) {
    return this.sellerApplicationsService.getMyApplication(req.user.id);
  }
}
