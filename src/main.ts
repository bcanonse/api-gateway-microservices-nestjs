import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { RpcCustomExceptionFilter } from '@common/exceptions';

import { AppModule } from './app.module';
import { envs } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = app.select(AppModule).get(Logger);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      stopAtFirstError: true,
    }),
  );

  app.useGlobalFilters(new RpcCustomExceptionFilter());

  await app.listen(envs.port);

  logger.log(`Application is running on: http://localhost:${envs.port}`);
}
bootstrap().catch((err: Error) => {
  const logger = new Logger('Bootstrap');
  logger.error(`Failed to start the application: ${err.message}`, err.stack);
  process.exit(1);
});
