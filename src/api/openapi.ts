import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function setupOpenApi(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('Engineering Task Tracker API')
    .setVersion('0.1.0')
    .setDescription([
      'Use the same host and port as this page. Path IDs are UUIDs. Send request bodies as JSON objects with the documented fields.',
      'The tracker routes validate requests and return **501 Not Implemented** for valid input. ' +
        'Responses labeled **Intended** describe the contract for the completed operations.',
      'The lock icon marks routes intended to use JWT Bearer authentication. ' +
        'The current stubs accept requests without a token.',
    ].join('\n\n'))
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description: 'Intended authentication. Send a JWT as Authorization: Bearer <access-token>.',
    })
    .build();

  SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, config), {
    customSiteTitle: 'Engineering Task Tracker API',
    swaggerOptions: { validatorUrl: null },
  });
}
