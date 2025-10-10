import { Test, TestingModule } from '@nestjs/testing';
import { LoanService } from './loan.service';
import { LoanApplication, LoanStatus } from './entities/loan-application.entity';
import { Vehicle } from '../vehicle/entities/vehicle.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateLoanApplicationDto } from './dto/create-loan-application.dto';

describe('LoanService', () => {
  let service: LoanService;
  let loanRepository: jest.Mocked<Repository<LoanApplication>>;
  let vehicleRepository: jest.Mocked<Repository<Vehicle>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LoanService,
        {
          provide: getRepositoryToken(LoanApplication),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Vehicle),
          useValue: {
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<LoanService>(LoanService);
    loanRepository = module.get(getRepositoryToken(LoanApplication));
    vehicleRepository = module.get(getRepositoryToken(Vehicle));
  });

  describe('createLoanApplication', () => {
    it('should create and save a loan application successfully', async () => {
      const dto: CreateLoanApplicationDto = {
        vehicleId: 1,
        applicantName: 'John Doe',
        applicantEmail: 'john@example.com',
        requestedAmount: 5000,
      };

      const vehicle = { id: 1 } as Vehicle;

      const loan = {
        id: 1,
        vehicle,
        vehicleId: dto.vehicleId,
        applicantName: dto.applicantName,
        applicantEmail: dto.applicantEmail,
        requestedAmount: dto.requestedAmount,
        status: LoanStatus.PENDING,
        createdAt: new Date(),
      } as unknown as LoanApplication;

      vehicleRepository.findOne.mockResolvedValue(vehicle);
      loanRepository.create.mockReturnValue(loan);
      loanRepository.save.mockResolvedValue(loan);

      const result = await service.createLoanApplication(dto);

      expect(vehicleRepository.findOne).toHaveBeenCalledWith({
        where: { id: dto.vehicleId },
      });
      expect(loanRepository.create).toHaveBeenCalledWith({
        vehicle,
        applicantName: dto.applicantName,
        applicantEmail: dto.applicantEmail,
        requestedAmount: dto.requestedAmount,
      });
      expect(loanRepository.save).toHaveBeenCalledWith(loan);
      expect(result).toEqual(loan);
    });

    it('should throw NotFoundException if vehicle does not exist', async () => {
      const dto: CreateLoanApplicationDto = {
        vehicleId: 99,
        applicantName: 'Jane Doe',
        applicantEmail: 'jane@example.com',
        requestedAmount: 7000,
      };

      vehicleRepository.findOne.mockResolvedValue(null);

      await expect(service.createLoanApplication(dto)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('updateStatus', () => {
    it('should update the loan status successfully', async () => {
      const loan = {
        id: 1,
        status: LoanStatus.PENDING,
        vehicle: { id: 1 } as Vehicle,
      } as unknown as LoanApplication;

      const updatedLoan = { ...loan, status: LoanStatus.APPROVED } as LoanApplication;

      loanRepository.findOne.mockResolvedValue(loan);
      loanRepository.save.mockResolvedValue(updatedLoan);

      const result = await service.updateStatus(1, LoanStatus.APPROVED);

      expect(loanRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
        relations: ['vehicle'],
      });
      expect(loanRepository.save).toHaveBeenCalledWith(updatedLoan);
      expect(result.status).toEqual(LoanStatus.APPROVED);
    });

    it('should throw NotFoundException if loan not found', async () => {
      loanRepository.findOne.mockResolvedValue(null);
      await expect(service.updateStatus(1, LoanStatus.REJECTED)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findAll', () => {
    it('should return all loans', async () => {
      const loans = [
        { id: 1, status: LoanStatus.PENDING },
        { id: 2, status: LoanStatus.APPROVED },
      ] as unknown as LoanApplication[];

      loanRepository.find.mockResolvedValue(loans);

      const result = await service.findAll();

      expect(loanRepository.find).toHaveBeenCalledWith({
        relations: ['vehicle'],
      });
      expect(result).toEqual(loans);
    });
  });

  describe('findOne', () => {
    it('should return a loan by ID', async () => {
      const loan = { id: 1, status: LoanStatus.PENDING } as unknown as LoanApplication;
      loanRepository.findOne.mockResolvedValue(loan);

      const result = await service.findOne(1);

      expect(loanRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
        relations: ['vehicle'],
      });
      expect(result).toEqual(loan);
    });

    it('should throw NotFoundException if loan not found', async () => {
      loanRepository.findOne.mockResolvedValue(null);
      await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
    });
  });
});


