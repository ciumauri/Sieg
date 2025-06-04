import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove propriedades não definidas nos DTOs
      forbidNonWhitelisted: true, // Retorna erro se enviar propriedade não esperada
      transform: true, // Transforma payloads para instâncias de DTOs automaticamente
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('SIEG API')
    .setDescription('API backend - Sistema Integrado Égide')
    .setVersion('1.0')
    .addTag('Families')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`🚀 SIEG rodando em http://localhost:${port}`);
}
void bootstrap();
