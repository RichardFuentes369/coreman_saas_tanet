import { Test, TestingModule } from '@nestjs/testing';
import { I18nService } from 'nestjs-i18n';
import { AsignacionService } from './asignacion.service';

describe('AsignacionService', () => {
  let service: AsignacionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AsignacionService,
{ provide: 'PERMISO_MODULO_REPOSITORY', useValue: {} },
        { provide: 'PERMISO_ASIGNACION_REPOSITORY', useValue: {} },
        { provide: I18nService, useValue: { t: (key: string) => key } },
      ],
    }).compile();

    service = module.get<AsignacionService>(AsignacionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
