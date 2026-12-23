import { loadEnv } from './core/config/load-env';

loadEnv();

import { Module } from '@nestjs/common';

import { ConfigModule, ConfigService } from '@nestjs/config';

import * as path from 'path';
import { AcceptLanguageResolver, I18nModule, QueryResolver } from 'nestjs-i18n';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { GlobalModule } from './core/global/global.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerModule } from '@nestjs/throttler';
import { loadClientModules } from './clients/loader';

import {
  AuthadminModule,
  AdminUserModule,
  UserModule,
  AuthuserModule,
  ModulosModule,
  AsignacionModule,
  VarModule,
  JsonModule
} from './core/mod/index'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.ENV_FILE ?? '.env',
    }),
    // MongooseModule.forRoot(process.env.MONGODB), 

    I18nModule.forRoot({
      fallbackLanguage: process.env.FALLBACK_LANG,
      loaderOptions: {
        path: path.join(process.cwd(), 'dist/nest/src/assets/i18n/'),
        watch: true,
      },
      resolvers: [
        new QueryResolver(['lang']),
      ],
      typesOutputPath: path.join(__dirname, '../src/generated/i18n.generated.ts'),
    }),

    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    GlobalModule,
    AuthadminModule,
    AdminUserModule,
    UserModule,
    AuthuserModule,
    ModulosModule,
    AsignacionModule,
    VarModule,
    JsonModule,
    // Overlay del cliente seleccionado por CLIENT_NAME (opcional).
    ...loadClientModules(),
  ],
  controllers: [AppController],
  providers: [
    AppService,
  ],
})
export class AppModule {

  constructor() {
    // console.log(__dirname, '/i18n/es')
    // console.log(process.env)
  }

}
