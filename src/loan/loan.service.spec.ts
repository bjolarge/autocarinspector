import { Test, TestingModule } from '@nestjs/testing';
import { LoanService } from './loan.service';
import { Vehicle } from '../vehicle/entities/vehicle.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { LoanApplication } from './entities/loan-application.entity';
import { Repository } from 'typeorm';

describe('LoanService', () => {
  let service: LoanService;
  let repo: Repository<LoanApplication>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LoanService,
        {
          provide: getRepositoryToken(LoanApplication),
          useValue: {
            find: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(LoanApplication),
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<LoanService>(LoanService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
