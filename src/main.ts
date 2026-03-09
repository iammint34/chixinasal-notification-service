import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import multipart from '@fastify/multipart';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  const config = app.get(ConfigService);

  const corsOrigin = config.get<string>('CORS_ORIGIN', 'http://localhost:3000');
  app.enableCors({ origin: corsOrigin });
  logger.log(`CORS enabled for origin: ${corsOrigin}`);

  await app.register(multipart, {
    limits: { fileSize: 5 * 1024 * 1024 },
  });
  logger.log('Multipart plugin registered (file size limit: 5MB)');

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  logger.log('Global ValidationPipe enabled (whitelist + transform)');

  const port = config.get<number>('PORT', 3000);
  await app.listen(port, '0.0.0.0');
  logger.log(`Server running on http://localhost:${port}`);
}

bootstrap();
