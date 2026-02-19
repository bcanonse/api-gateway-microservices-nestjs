import {
  Controller,
  Delete,
  Get,
  Inject,
  Logger,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ClientProxy } from '@nestjs/microservices';

import { PRODUCTS_SERVICE } from '@config/services';
import { PaginationDto } from 'src/common/dto';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly _logger: Logger,
    @Inject(PRODUCTS_SERVICE)
    private readonly _productClient: ClientProxy,
  ) {}

  @Post()
  createProduct() {
    this._logger.log('Creating a new product', ProductsController.name);
    return { message: 'Product created successfully' };
  }

  @Get()
  findAllProducts(@Query() paginationDto: PaginationDto) {
    this._logger.log('Retrieving all products', ProductsController.name);
    return this._productClient.send('findAllProducts', paginationDto);
  }

  @Get(':id')
  findProductById(@Param('id', ParseIntPipe) id: number) {
    this._logger.log('Retrieving a product by ID', ProductsController.name);
    return { message: `Product details ${id}` };
  }

  @Patch(':id')
  updateProduct(@Param('id', ParseIntPipe) id: number) {
    this._logger.log('Updating a product by ID', ProductsController.name);
    return { message: `Product updated successfully ${id}` };
  }

  @Delete(':id')
  deleteProduct(@Param('id', ParseIntPipe) id: number) {
    this._logger.log('Deleting a product by ID', ProductsController.name);
    return { message: `Product deleted successfully ${id}` };
  }
}
