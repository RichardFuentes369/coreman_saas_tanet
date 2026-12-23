import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateVarDto } from './dto/create-var.dto';
import { UpdateVarDto } from './dto/update-var.dto';
import { I18nService } from 'nestjs-i18n';
import { In, Like, Repository } from 'typeorm';
import { Var } from './entities/var.entity';
import { PaginationDto } from '@global/dto/pagination.dto';
import { FilterVarDto } from './dto/filter-var.dto';
@Injectable()
export class VarService {
  constructor(
    @Inject('VAR_VAR_MODULO_REPOSITORY')
    private moduloRepository: Repository<Var>,
    private i18n: I18nService
  ) { }


  listarPropiedadesTabla(T) {
    const metadata = T.metadata;
    return metadata.columns.map((column) => column.propertyName);
  }

  async findPaginada(lang: string, filterVarDto: FilterVarDto) {

    const { limit, page, field = 'id', order = 'Asc' } = filterVarDto

    if (!filterVarDto.page && !filterVarDto.limit) throw new NotFoundException(
      this.i18n.t('modulo.MSJ_ERROR_PARAMETRO_LISTA_NO_ENVIADO', { lang, args: { field: field } })
    )

    if (field == '') throw new NotFoundException(
      this.i18n.t('modulo.MSJ_ERROR_PARAMETRO_CAMPO_FILTRO_NO_ENVIADO', { lang, args: { field: field } })
    )
    if (!filterVarDto.page) throw new NotFoundException(
      this.i18n.t('modulo.MSJ_ERROR_PARAMETRO_CAMPO_PAGE_NO_ENVIADO', { lang, args: { field: field } })
    )
    if (!filterVarDto.limit) throw new NotFoundException(
      this.i18n.t('modulo.MSJ_ERROR_PARAMETRO_CAMPO_LIMIT_NO_ENVIADO', { lang, args: { field: field } })
    )

    if (field != '') {
      const propiedades = this.listarPropiedadesTabla(this.moduloRepository)
      const arratResult = propiedades.filter(obj => obj === field).length

      if (arratResult == 0) throw new NotFoundException(
        this.i18n.t('user.MSJ_ERROR_PARAMETRO_NO_EXISTE', { lang, args: { field: field } })
      )
    }
    
    const skipeReal = (page == 1) ? 0 : (page - 1) * limit

    const where: any = {};

    if (filterVarDto.nombre !== undefined && filterVarDto.nombre) {
      where.nombre = Like(`%${filterVarDto.nombre}%`);
    }


    const peticion = async (page) => {
      return await this.moduloRepository.find({
        skip: page,
        take: limit,
        where: where,
        order: {
          [field]: order
        }
      })
    }

    const totalRecords = async () => {
      return await this.moduloRepository.count({
      })
    }

    return [{
      'result': await peticion(skipeReal),
      'pagination': {
        'page': page,
        'perPage': limit,
        'previou': (page == 1) ? null : page - 1,
        'next': (await peticion(page * limit)).length == 0 ? null : page + 1,
        'totalRecord': await totalRecords()
      },
      'order': {
        'order': order,
        'field': field
      }
    }]

  }

  findName(
    name: string,
  ) {
    return this.moduloRepository.findOne({
      where: [{ nombre: name }],
      order: { id: 'DESC' }
    });
  }

  findOne(
    lang: string,
    id: number
  ) {
    return this.moduloRepository.findOne({
      where: [{ id: id }],
      order: { id: 'DESC' }
    });
  }

  async create(
    lang: string,
    createVarDto: CreateVarDto,
    userId: number
  ) {
    try {

      const encontrarVariable = await this.findName(createVarDto.nombre)

      if (encontrarVariable) throw new NotFoundException(
        this.i18n.t('user.MSJ_ERROR_USER_EXIST', { lang, args: { nombre: createVarDto.nombre } })
      )

      this.moduloRepository.save(createVarDto);
      return {
        'title': this.i18n.t('user.MSJ_USUARIO_TITTLE', { lang }),
        'message': this.i18n.t('user.MSJ_USUARIO_CREADO_EXITOSAMENTE_TITTLE', { lang }),
        'status': 200,
      }

    } catch (error) {
      const err = error as {
        message?: string;
        response?: { error?: string; message?: string };
      };

      return {
        title: err.response?.error ?? err.response?.message,
        text: err.response?.error,
        message: err.response?.message ?? err.message,
      };
    }
  }

  async update(
    lang: string,
    id: number,
    updateVarDto: UpdateVarDto,
    userId: number
  ) {
    const property = await this.moduloRepository.findOne({
      where: { id }
    });

    if (updateVarDto.nombre) {
      if (updateVarDto.nombre != property.nombre) {

        let concidencia = await this.moduloRepository.findOne({
          where: [{ nombre: updateVarDto.nombre }]
        });

        if (concidencia) throw new NotFoundException(
          this.i18n.t('user.MSJ_ERROR_USER_EXIST', { lang, args: { correo: updateVarDto.nombre } })
        )

      }
    }

    return this.moduloRepository.save({
      ...property, // existing fields
      ...updateVarDto // updated fields
    });
  }

  async remove(
    lang: string,
    id: number[],
    userId: number
  ) {
    return this.moduloRepository.delete({ id: In(id) })
  }

  async contadorVariables(
    lang: string
  ) {
    const cont1 = await this.moduloRepository.count()

    const data = {
      "count_total_var": cont1
    }

    return data
  }

  async getVar(name: string){
    return this.moduloRepository.findOne({
      where: [{ nombre: name }]
    });
  }
}
