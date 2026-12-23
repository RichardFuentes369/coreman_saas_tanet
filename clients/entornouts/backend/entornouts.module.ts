import { Module } from '@nestjs/common';

/**
 * Backend exclusivo del cliente entornouts.
 *
 * Importa módulos del core (@core/*, @module/*) y registra aquí solo lo suyo.
 * El core NUNCA importa desde este archivo.
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
})
export class ClientModule {}
