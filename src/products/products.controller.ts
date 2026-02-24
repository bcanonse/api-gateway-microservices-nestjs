import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Logger,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';

import { catchError } from 'rxjs';

import { PaginationDto } from '@common/dto';
import { PRODUCTS_SERVICE } from '@config/services';
import { CreateProductDto, UpdateProductDto } from '@products/dto';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly _logger: Logger,
    @Inject(PRODUCTS_SERVICE)
    private readonly _productClient: ClientProxy,
  ) {}

  @Post()
  createProduct(@Body() createProductDto: CreateProductDto) {
    this._logger.log('Creating a new product', ProductsController.name);
    return this._productClient.send('createProduct', createProductDto).pipe(
      catchError((error: object) => {
        throw new RpcException(error);
      }),
    );
  }

  @Get()
  findAllProducts(@Query() paginationDto: PaginationDto) {
    this._logger.log('Retrieving all products', ProductsController.name);
    return this._productClient.send('findAllProducts', paginationDto);
  }

  @Get(':id')
  findProductById(@Param('id', ParseUUIDPipe) id: string) {
    this._logger.log('Retrieving a product by ID', ProductsController.name);
    return this._productClient.send('findOneProduct', id).pipe(
      catchError((error: object) => {
        throw new RpcException(error);
      }),
    );
  }

  @Patch(':id')
  updateProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    this._logger.log('Updating a product by ID', ProductsController.name);
    return this._productClient
      .send('updateProduct', { id, ...updateProductDto })
      .pipe(
        catchError((error: object) => {
          throw new RpcException(error);
        }),
      );
  }

  @Delete(':id')
  deleteProduct(@Param('id', ParseUUIDPipe) id: string) {
    this._logger.log('Deleting a product by ID', ProductsController.name);
    return this._productClient.send('removeProduct', id).pipe(
      catchError((error: object) => {
        throw new RpcException(error);
      }),
    );
  }
}
