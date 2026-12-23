import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { JsonService } from './json.service';
import { CreateJsonDto } from './dto/create-json.dto';
import { UpdateJsonDto } from './dto/update-json.dto';
import { ApiTags } from '@nestjs/swagger';
import { GetUser } from '@decorator/getIdUser.decorator';
import { PaginationDto } from '@global/dto/pagination.dto';
import { AdminGuard } from '@guard/admin/admin.guard';
import { FilterJsonDto } from './dto/filter-json.dto';

@Controller('json')
export class JsonController {
  constructor(private readonly jsonService: JsonService) { }

  @ApiTags('vars_json')
  @Get('obtener-vars-json')
  findPaginada(
    @Query('lang') lang: string,
    @Query() filterJsonDto: FilterJsonDto,
    @GetUser('id') userId: number
  ) {
    return this.jsonService.findPaginada(
      lang,
      filterJsonDto
    );
  }

  @UseGuards(AdminGuard)
  @Get('obtener-var-json')
  findOne(
    @Query('_id') _id: string,
    @Query('lang') lang: string,
    @GetUser('id') userId: number
  ) {
    return this.jsonService.findOne(
      lang,
      +_id
    );
  }

  @UseGuards(AdminGuard)
  @Post('crear-var-json')
  create(
    @Query('lang') lang:string,
    @Body() createVar: CreateJsonDto,
    @GetUser('id') userId: number
  ) {
    return this.jsonService.create(
      lang,
      createVar,
      userId
    );
  }

  @UseGuards(AdminGuard)
  @Patch('editar-var-json')
  update(
    @Query('lang') lang: string,
    @Query('_id') _id: string,
    @Body() updateJsonDto: UpdateJsonDto,
    @GetUser('id') userId: number
  ) {
    return this.jsonService.update(
      lang,
      +_id,
      updateJsonDto,
      userId
    );
  }

  @UseGuards(AdminGuard)
  @Delete('eliminar-var-json')
  remove(
    @Query('lang') lang:string,
    @Query('_id') _id: string,
    @GetUser('id') userId: number
  ) {
    const idsNumeros: number[] = _id.split(',').map(str => parseInt(str.trim(), 10));
    return this.jsonService.remove(
      lang,
      idsNumeros,
      userId
    );
  }

  // contadores
  @Get('obtener-contadores-json')
  async contadores(
    @Query('lang') lang:string,
  ) {
    return this.jsonService.contadorVariables(lang);
  }

  @Get('getJson')
  async getVar(
    @Query('name') name: string
  ) {
    return this.jsonService.getJson(name);
  }

  @UseGuards(AdminGuard)
  @Post('actualizar-ip-socket-barcode')
  async ipSocket() {
    return this.jsonService.actualizarIpSocket();
  }

  @Get('getJson')
  async getJson(
    @Query('name') name: string
  ) {
    return this.jsonService.getJson(name);
  }
}
