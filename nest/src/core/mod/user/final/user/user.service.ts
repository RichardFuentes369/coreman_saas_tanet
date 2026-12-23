import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import * as ExcelJS from 'exceljs';
import * as bcrypt from 'bcrypt';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { execFileSync } from 'child_process';

import { In, Like, Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { PaginationDto } from '@global/dto/pagination.dto';
import { FilterUserDto } from '@module/user/dto/filter-user.dto';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class UserService {
  constructor(
    @Inject('USER_REPOSITORY')
    private userRepository: Repository<User>,
    private i18n: I18nService
  ) { }

  listarPropiedadesTabla(T) {
    const metadata = T.metadata;
    return metadata.columns.map((column) => column.propertyName);
  }

  async findAll(
    filterUserDto: FilterUserDto,
    lang: string
  ) {

    const { limit, page, field = 'id', order = 'Asc' } = filterUserDto

    if (!filterUserDto.page && !filterUserDto.limit) throw new NotFoundException(
      this.i18n.t('user.MSJ_ERROR_PARAMETRO_LISTA_NO_ENVIADO', { lang, args: { field: field } })
    )

    if (field == '') throw new NotFoundException(
      this.i18n.t('user.MSJ_ERROR_PARAMETRO_CAMPO_FILTRO_NO_ENVIADO', { lang, args: { field: field } })
    )
    if (!filterUserDto.page) throw new NotFoundException(
      this.i18n.t('user.MSJ_ERROR_PARAMETRO_CAMPO_PAGE_NO_ENVIADO', { lang, args: { field: field } })
    )
    if (!filterUserDto.limit) throw new NotFoundException(
      this.i18n.t('user.MSJ_ERROR_PARAMETRO_CAMPO_LIMIT_NO_ENVIADO', { lang, args: { field: field } })
    )

    if (field != '') {
      const propiedades = this.listarPropiedadesTabla(this.userRepository)
      const arratResult = propiedades.filter(obj => obj === field).length

      if (arratResult == 0) throw new NotFoundException(
        this.i18n.t('user.MSJ_ERROR_PARAMETRO_NO_EXISTE', { lang, args: { field: field } })
      )
    }

    const skipeReal = (page == 1) ? 0 : (page - 1) * limit

    const where: any = {};

    if (filterUserDto.email !== undefined && filterUserDto.email) {
      where.email = Like(`%${filterUserDto.email}%`);
    }
    if (filterUserDto.firstName !== undefined && filterUserDto.firstName) {
      where.firstName = Like(`%${filterUserDto.firstName}%`);
    }
    if (filterUserDto.lastName !== undefined && filterUserDto.lastName) {
      where.lastName = Like(`%${filterUserDto.lastName}%`);
    }
    if (filterUserDto.isActive !== undefined && filterUserDto.isActive === 0 || filterUserDto.isActive === 1) {
      where.isActive = filterUserDto.isActive;
    }

    const peticion = async (page) => {
      return await this.userRepository.find({
        skip: page,
        take: limit,
        where: where,
        order: {
          [field]: order
        }
      })
    }

    const totalRecords = async () => {
      return await this.userRepository.count({
        where: where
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

  findOne(
    id: number,
    lang: string,
  ) {
    return this.userRepository.findOne({
      where: [{ id: id }],
      order: { id: 'DESC' }
    });
  }

  async findUsernameEmail(username: string): Promise<User> {
    return this.userRepository.findOne({
      where: [{ email: username }]
    });
  }

  async updatePasswordHash(id: number, hashed: string) {
    return this.userRepository.update({ id }, { password: hashed });
  }


  // requieren permisos de usuario
  async create(
    createUserDto: CreateUserDto,
    lang: string,
    userId: number
  ) {
    try {
      const encontrarCorreo = await this.findUsernameEmail(createUserDto.email)

      if (encontrarCorreo) throw new NotFoundException(`
        Este correo ${createUserDto.email}, ya esta registrado en nuestra base de datos
      `)
      const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
      await this.userRepository.save({ ...createUserDto, password: hashedPassword });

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
    updateUserDto: UpdateUserDto,
    userId: number
  ) {
    const property = await this.userRepository.findOne({
      where: { id }
    });

    if (!property) {
      throw new NotFoundException('Final no encontrado'); // Buena práctica por si no existe el ID
    }

    if (updateUserDto.email) {
      if (updateUserDto.email != property.email) {

        let concidencia = await this.userRepository.findOne({
          where: [{ email: updateUserDto.email }]
        });

        if (concidencia) throw new NotFoundException(
          this.i18n.t('user.MSJ_ERROR_USER_EXIST', { lang, args: { correo: updateUserDto.email } })
        )

      }
    }

    if (updateUserDto.password && updateUserDto.password.trim() !== '') {
      (updateUserDto as any).password = await bcrypt.hash(updateUserDto.password, 10);
    } else {
      delete (updateUserDto as Record<string, any>).password;
    }
    return this.userRepository.save({
      ...property, // existing fields
      ...updateUserDto // updated fields
    });
  }

  updateStatus(
    id: number[],
    isActiveo: boolean,
    lang: string,
    userId: number
  ) {
    return this.userRepository.update(
      { id: In(id) },
      { isActive: isActiveo }
    );
  }

  remove(
    id: number[],
    lang: string,
    userId: number
  ) {
    return this.userRepository.delete({ id: In(id) })
  }

  async contadoresUsuarios(
    lang: string
  ) {
    const cont1 = await this.userRepository.count()
    const cont2 = await this.userRepository.count({ where: { isActive: true } })
    const cont3 = await this.userRepository.count({ where: { isActive: false } })

    const data = {
      "count_total_users": cont1,
      "count_actived_users": cont2,
      "count_suspend_users": cont3
    }

    return data
  }

  // reporte pendiente permisos
  async generarExcel(allParams: any, lang: string) {
    const where: any = {};

    const getSearchValue = (param: any) => {
      if (Array.isArray(param)) {
        const val = param.find(v => v !== 'true');
        return (val !== undefined && val !== '') ? val : null;
      }
      return (param !== 'true' && param !== '' && param !== undefined) ? param : null;
    };

    const emailVal = getSearchValue(allParams.email);
    if (emailVal) where.email = Like(`%${emailVal}%`);

    const firstNameVal = getSearchValue(allParams.firstName);
    if (firstNameVal) where.firstName = Like(`%${firstNameVal}%`);

    const lastNameVal = getSearchValue(allParams.lastName);
    if (lastNameVal) where.lastName = Like(`%${lastNameVal}%`);

    const activeVal = getSearchValue(allParams.isActive);
    if (activeVal !== null) {
      where.isActive = (activeVal == 0) ? 0 : 1;
    }

    const data = await this.userRepository.find({ where });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Reporte de Lotes');

    const masterColumns = [
      { header: 'Id', key: 'id', width: 10 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Nombre', key: 'firstName', width: 20 },
      { header: 'Apellido', key: 'lastName', width: 20 },
      { header: 'Estado', key: 'isActive', width: 15 }
    ];

    const dynamicColumns = masterColumns.filter(col => {
      const val = allParams[col.key];
      return Array.isArray(val) ? val.includes('true') : val === 'true';
    });

    worksheet.columns = dynamicColumns;
    worksheet.addRows(data);
    return await workbook.xlsx.writeBuffer();
  }

  async generarCsv(allParams: any, lang: string) {
    const where: any = {};

    const getSearchValue = (param: any) => {
      if (Array.isArray(param)) {
        const val = param.find(v => v !== 'true');
        return (val !== undefined && val !== '') ? val : null;
      }
      return (param !== 'true' && param !== '' && param !== undefined) ? param : null;
    };

    const emailVal = getSearchValue(allParams.email);
    if (emailVal) where.email = Like(`%${emailVal}%`);

    const firstNameVal = getSearchValue(allParams.firstName);
    if (firstNameVal) where.firstName = Like(`%${firstNameVal}%`);

    const lastNameVal = getSearchValue(allParams.lastName);
    if (lastNameVal) where.lastName = Like(`%${lastNameVal}%`);

    const activeVal = getSearchValue(allParams.isActive);
    if (activeVal !== null) {
      where.isActive = (activeVal == 0) ? 0 : 1;
    }

    const data = await this.userRepository.find({ where });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Reporte');

    const masterColumns = [
      { header: 'Id', key: 'id', width: 10 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Nombre', key: 'firstName', width: 20 },
      { header: 'Apellido', key: 'lastName', width: 20 },
      { header: 'Estado', key: 'isActive', width: 15 }
    ];

    const dynamicColumns = masterColumns.filter(col => {
      const val = allParams[col.key];
      return Array.isArray(val) ? val.includes('true') : val === 'true';
    });

    worksheet.columns = dynamicColumns;
    worksheet.addRows(data);

    return await workbook.csv.writeBuffer({
      formatterOptions: {
        delimiter: ',',
        quote: '"'
      }
    });
  }
}
