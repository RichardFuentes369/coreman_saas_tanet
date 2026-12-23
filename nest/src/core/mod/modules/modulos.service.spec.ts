import { Test, TestingModule } from '@nestjs/testing';
import { I18nService } from 'nestjs-i18n';
import { ModulosService } from './modulos.service';

describe('ModulosService', () => {
  let service: ModulosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulosService,
{ provide: 'PERMISO_MODULO_REPOSITORY', useValue: {} },
        { provide: 'PERMISO_ASIGNACION_REPOSITORY', useValue: {} },
        { provide: I18nService, useValue: { t: (key: string) => key } },
      ],
    }).compile();

    service = module.get<ModulosService>(ModulosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
