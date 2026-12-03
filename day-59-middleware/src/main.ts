import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log(`Day 59 API is running at http://localhost:${port}/api/v1`);
}
bootstrap();
