import { Test, TestingModule } from '@nestjs/testing';
import { I18nService } from 'nestjs-i18n';

import { AsignacionService } from '@module/user/admin/permission/asignacion/asignacion.service';
import { AdminService } from './admin.service';

describe('AdminService', () => {
  let service: AdminService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdminService,
{ provide: 'ADMIN_REPOSITORY', useValue: {} },
        { provide: AsignacionService, useValue: {} },
        { provide: I18nService, useValue: { t: (key: string) => key } },
      ],
    }).compile();

    service = module.get<AdminService>(AdminService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
