import { Test, TestingModule } from '@nestjs/testing';
import { ThrottlerGuard } from '@nestjs/throttler';

import { AdminGuard } from '@guard/admin/admin.guard';
import { FinalGuard } from '@guard/final/final.guard';
import { AuthuserService } from './auth.service';
import { AuthuserController } from './auth.controller';

describe('AuthuserController', () => {
  let controller: AuthuserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthuserController],
      providers: [
        { provide: AuthuserService, useValue: {} },
      ],
    })
      .overrideGuard(AdminGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(FinalGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AuthuserController>(AuthuserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
