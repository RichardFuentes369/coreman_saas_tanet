import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { I18nService } from 'nestjs-i18n';

import { UserService } from '@module/user/final/user/user.service';
import { TokenBlacklistService } from '@global/services/token-blacklist.service';
import { AuthuserService } from './auth.service';

describe('AuthuserService', () => {
  let service: AuthuserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthuserService,
{ provide: UserService, useValue: {} },
        { provide: JwtService, useValue: {} },
        { provide: I18nService, useValue: { t: (key: string) => key } },
        { provide: TokenBlacklistService, useValue: {} },
      ],
    }).compile();

    service = module.get<AuthuserService>(AuthuserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
