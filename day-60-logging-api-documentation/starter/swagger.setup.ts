import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Addis Eats API')
    .setDescription(
      'Food delivery API for Addis Ababa. Money values are whole santim (24000 means 240.00 ETB). TeleBirr phone numbers use the 09XXXXXXXX format.'
    )
    .setVersion('1.0')
    .addTag('restaurants', 'Restaurants and their delivery areas')
    .addTag('dishes', 'Dishes available to order')
    .addTag('orders', 'Customer orders and order status')
    .addTag('health', 'Service health check')
    .addApiKey({ type: 'apiKey', name: 'x-api-key', in: 'header' }, 'api-key')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    jsonDocumentUrl: 'docs-json',
    swaggerOptions: { persistAuthorization: true }
  });
  return document;
}
