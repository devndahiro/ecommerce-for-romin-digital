import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Req() req: any, @Body() body: { items: { productId: string; quantity: number }[] }) {
    return this.ordersService.create(req.user.id, body.items);
  }

  @Get()
  async listMine(@Req() req: any) {
    return this.ordersService.listByUser(req.user.id);
  }

  @Get(':id')
  async detail(@Req() req: any, @Param('id') id: string) {
    return this.ordersService.detailForUser(req.user.id, id);
  }
}
