import { Logger, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { envs, PRODUCTS_SERVICE } from '@config/index';

import { ProductsController } from '@products/products.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: PRODUCTS_SERVICE,
        transport: Transport.TCP,
        options: {
          host: envs.hostProductsService,
          port: envs.portProductsService,
        },
      },
    ]),
  ],
  controllers: [ProductsController],
  providers: [Logger],
})
export class ProductsModule {}
