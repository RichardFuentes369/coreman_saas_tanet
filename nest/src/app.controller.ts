import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /** Datos públicos del despliegue: qué cliente/BD está activa. */
  @Get('client-info')
  getClientInfo(): { client: string | null; database: string | null } {
    return {
      client: process.env.CLIENT_NAME?.trim() || null,
      database: process.env.DATABASENAME?.trim() || null,
    };
  }
}
