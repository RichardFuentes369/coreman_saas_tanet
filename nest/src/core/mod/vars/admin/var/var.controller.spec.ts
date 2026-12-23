import { Test, TestingModule } from '@nestjs/testing';
import { ThrottlerGuard } from '@nestjs/throttler';

import { AdminGuard } from '@guard/admin/admin.guard';
import { FinalGuard } from '@guard/final/final.guard';
import { VarService } from './var.service';
import { VarController } from './var.controller';

describe('VarController', () => {
  let controller: VarController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VarController],
      providers: [
        { provide: VarService, useValue: {} },
      ],
    })
      .overrideGuard(AdminGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(FinalGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<VarController>(VarController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
