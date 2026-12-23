import { Test, TestingModule } from '@nestjs/testing';
import { ThrottlerGuard } from '@nestjs/throttler';

import { AdminGuard } from '@guard/admin/admin.guard';
import { FinalGuard } from '@guard/final/final.guard';
import { ModulosService } from './modulos.service';
import { ModulosController } from './modulos.controller';

describe('ModulosController', () => {
  let controller: ModulosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ModulosController],
      providers: [
        { provide: ModulosService, useValue: {} },
      ],
    })
      .overrideGuard(AdminGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(FinalGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ModulosController>(ModulosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
