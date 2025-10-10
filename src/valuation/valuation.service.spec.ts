import { Test, TestingModule } from '@nestjs/testing';
import { ValuationService } from './valuation.service';
import { VehicleService } from '../vehicle/vehicle.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Valuation } from './entities/valuation.entity';
import { Repository } from 'typeorm';

describe('ValuationService', () => {
  let service: ValuationService;
  let repo: Repository<Valuation>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ValuationService,
        VehicleService,
        {
          provide: getRepositoryToken(Valuation),
          useValue: {
            find: jest.fn(),
            save: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ValuationService>(ValuationService);
    repo = module.get<Repository<Valuation>>(getRepositoryToken(Valuation));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
