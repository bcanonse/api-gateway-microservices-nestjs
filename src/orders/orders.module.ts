import { Logger, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { envs, ORDERS_SERVICE } from '@config/index';

import { OrdersController } from '@orders/orders.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: ORDERS_SERVICE,
        transport: Transport.TCP,
        options: {
          host: envs.hostOrdersService,
          port: envs.portOrdersService,
        },
      },
    ]),
  ],
  controllers: [OrdersController],
  providers: [Logger],
})
export class OrdersModule {}
