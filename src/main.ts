import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { setupOpenApi } from './api/openapi';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  setupOpenApi(app);
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
