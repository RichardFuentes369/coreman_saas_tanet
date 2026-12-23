import { Test, TestingModule } from '@nestjs/testing';
import { ThrottlerGuard } from '@nestjs/throttler';

import { AdminGuard } from '@guard/admin/admin.guard';
import { FinalGuard } from '@guard/final/final.guard';
import { AsignacionService } from './asignacion.service';
import { AsignacionController } from './asignacion.controller';

describe('AsignacionController', () => {
  let controller: AsignacionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AsignacionController],
      providers: [
        { provide: AsignacionService, useValue: {} },
      ],
    })
      .overrideGuard(AdminGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(FinalGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AsignacionController>(AsignacionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
