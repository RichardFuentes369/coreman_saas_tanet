import { Test, TestingModule } from '@nestjs/testing';
import { ThrottlerGuard } from '@nestjs/throttler';

import { AdminGuard } from '@guard/admin/admin.guard';
import { FinalGuard } from '@guard/final/final.guard';
import { JsonService } from './json.service';
import { JsonController } from './json.controller';

describe('JsonController', () => {
  let controller: JsonController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JsonController],
      providers: [
        { provide: JsonService, useValue: {} },
      ],
    })
      .overrideGuard(AdminGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(FinalGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<JsonController>(JsonController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
