import { Logger, Module } from '@nestjs/common';

import { ProductsModule } from '@products/products.module';

@Module({
  providers: [Logger],
  exports: [Logger],
  imports: [ProductsModule],
})
export class AppModule {}
