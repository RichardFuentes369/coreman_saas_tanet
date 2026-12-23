import { loadEnv } from './core/config/load-env';

loadEnv();

import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import * as cookieParserModule from 'cookie-parser';

type ExpressMiddleware = (
  req: unknown,
  res: unknown,
  next: (err?: unknown) => void,
) => void;

type CookieParserFactory = (options?: unknown) => ExpressMiddleware;

const resolveCookieParser = (): CookieParserFactory | undefined => {
  const mod = cookieParserModule as unknown as {
    default?: unknown;
    cookieParser?: unknown;
  };
  if (typeof cookieParserModule === 'function') {
    return cookieParserModule as unknown as CookieParserFactory;
  }
  if (typeof mod.default === 'function') {
    return mod.default as CookieParserFactory;
  }
  if (typeof mod.cookieParser === 'function') {
    return mod.cookieParser as CookieParserFactory;
  }
  return undefined;
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const cookieParserFactory = resolveCookieParser();
  if (cookieParserFactory) {
    app.use(cookieParserFactory());
  }

  app.setGlobalPrefix('api')
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true
      }
    })
  )

  // inicio documentación //
  const config = new DocumentBuilder()
    .setTitle('Core')
    .setDescription('Descripción core apis')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  // fin documentación //

  const corsOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : null;
  app.enableCors({
    origin: corsOrigins ? corsOrigins : true,
    methods: 'GET, HEAD, PUT, PATCH, POST, DELETE, OPTIONS',
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept-Language'],
    credentials: true,
  });
  await app.listen(process.env.PORT);
}
bootstrap();
