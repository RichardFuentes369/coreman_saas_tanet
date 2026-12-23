import { Test, TestingModule } from '@nestjs/testing';
import { I18nService } from 'nestjs-i18n';
import { JsonService } from './json.service';

describe('JsonService', () => {
  let service: JsonService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JsonService,
{ provide: 'VAR_JSON_MODULO_REPOSITORY', useValue: {} },
        { provide: I18nService, useValue: { t: (key: string) => key } },
      ],
    }).compile();

    service = module.get<JsonService>(JsonService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
