import {
  Body,
  Controller,
  Get,
  Inject,
  Logger,
  Post,
  Query,
} from '@nestjs/common';

import { ClientProxy, RpcException } from '@nestjs/microservices';

import { catchError } from 'rxjs';

import { PaginationDto } from '@common/dto';
import { ORDERS_SERVICE } from '@config/services';

import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly _logger: Logger,
    @Inject(ORDERS_SERVICE)
    private readonly _ordersClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    this._logger.log('Creating a new order', OrdersController.name);
    return this._ordersClient.send('createOrder', createOrderDto).pipe(
      catchError((error: object) => {
        throw new RpcException(error);
      }),
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    this._logger.log('Retrieving all orders', OrdersController.name);
    return this._ordersClient.send('findAllOrders', paginationDto);
  }
}
