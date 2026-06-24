import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Req() req: any,
    @Body() body: { productId: string; rating: number; comment?: string },
  ) {
    return this.reviewsService.create(req.user.id, body);
  }

  @Get('/product/:id')
  async listForProduct(@Param('id') id: string) {
    return this.reviewsService.listForProduct(id);
  }
}
