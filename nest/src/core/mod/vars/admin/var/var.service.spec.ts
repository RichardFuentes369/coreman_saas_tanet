import { Test, TestingModule } from '@nestjs/testing';
import { I18nService } from 'nestjs-i18n';
import { VarService } from './var.service';

describe('VarService', () => {
  let service: VarService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VarService,
{ provide: 'VAR_VAR_MODULO_REPOSITORY', useValue: {} },
        { provide: I18nService, useValue: { t: (key: string) => key } },
      ],
    }).compile();

    service = module.get<VarService>(VarService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
