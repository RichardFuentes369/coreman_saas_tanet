import { Test, TestingModule } from '@nestjs/testing';
import { ThrottlerGuard } from '@nestjs/throttler';

import { AdminGuard } from '@guard/admin/admin.guard';
import { FinalGuard } from '@guard/final/final.guard';
import { AuthadminService } from './auth.service';
import { AuthadminController } from './auth.controller';

describe('AuthadminController', () => {
  let controller: AuthadminController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthadminController],
      providers: [
        { provide: AuthadminService, useValue: {} },
      ],
    })
      .overrideGuard(AdminGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(FinalGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AuthadminController>(AuthadminController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
