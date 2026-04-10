import { Controller, Get, Query, Res } from '@nestjs/common';
import { ProductsService } from './products.service';
import type { Response } from 'express';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(@Query('category') category?: string, @Query('featured') featured?: string) {
    return this.productsService.findAll(category, featured === 'true');
  }

  @Get('sharam-promotions')
  async getSharamPromotions(): Promise<any> {
    return this.productsService.fetchSharamPromotions();
  }

  @Get('sharam-logo')
  async getSharamLogo(@Res() res: Response): Promise<void> {
    return this.productsService.fetchSharamLogo(res);
  }
}
