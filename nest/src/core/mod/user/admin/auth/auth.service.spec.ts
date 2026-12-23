import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { I18nService } from 'nestjs-i18n';

import { AdminService } from '@module/user/admin/user/admin.service';
import { TokenBlacklistService } from '@global/services/token-blacklist.service';
import { AuthadminService } from './auth.service';

describe('AuthadminService', () => {
  let service: AuthadminService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthadminService,
{ provide: AdminService, useValue: {} },
        { provide: JwtService, useValue: {} },
        { provide: I18nService, useValue: { t: (key: string) => key } },
        { provide: TokenBlacklistService, useValue: {} },
      ],
    }).compile();

    service = module.get<AuthadminService>(AuthadminService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
