import {
  Controller,
  Delete,
  Get,
  Logger,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

@Controller('products')
export class ProductsController {
  constructor(private readonly _logger: Logger) {}

  @Post()
  createProduct() {
    this._logger.log('Creating a new product', ProductsController.name);
    return { message: 'Product created successfully' };
  }

  @Get()
  findAllProducts() {
    this._logger.log('Retrieving all products', ProductsController.name);
    return { message: 'List of all products' };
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
