import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('E-Commerce APP')
    .setDescription('API for E-Commerce APP')
    .setVersion('1.0')
    .addTag('E-Commerce APP')
    .addBearerAuth()
    .build();
  const documentFactory = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, documentFactory, {
    customCss: `
      .swagger-ui { filter: invert(88%) hue-rotate(180deg); }
      .swagger-ui .microlight { filter: invert(100%); }
    `,
  });
}
