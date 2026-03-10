import { Logger, Module } from '@nestjs/common';

import { OrdersModule } from '@orders/orders.module';
import { ProductsModule } from '@products/products.module';

@Module({
  providers: [Logger],
  exports: [Logger],
  imports: [ProductsModule, OrdersModule],
})
export class AppModule {}
