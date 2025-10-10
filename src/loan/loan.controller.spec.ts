import { Test, TestingModule } from '@nestjs/testing';
import { LoanController } from './loan.controller';
import { LoanService } from './loan.service';
import { CreateLoanApplicationDto } from './dto/create-loan-application.dto';
import { LoanStatus } from './entities/loan-application.entity';

describe('LoanController', () => {
  let controller: LoanController;
  let service: LoanService;

  const mockLoanService = {
    createLoanApplication: jest.fn(),
    updateStatus: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LoanController],
      providers: [
        {
          provide: LoanService,
          useValue: mockLoanService,
        },
      ],
    }).compile();

    controller = module.get<LoanController>(LoanController);
    service = module.get<LoanService>(LoanService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should call loanService.createLoanApplication() with correct DTO', async () => {
    const dto: CreateLoanApplicationDto = {
      vehicleId: 1,
      applicantName: 'John Doe',
      applicantEmail:'fanta@gmail.com',
      requestedAmount: 5000,
    };
    const expected = { id: 1, ...dto };

    mockLoanService.createLoanApplication.mockResolvedValue(expected);

    const result = await controller.apply(dto);

    expect(service.createLoanApplication).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expected);
  });

  it('should call loanService.updateStatus() with correct params', async () => {
    const id = '1';
    const status: LoanStatus = LoanStatus.APPROVED;
    const updatedLoan = { id: 1, status };

    mockLoanService.updateStatus.mockResolvedValue(updatedLoan);

    const result = await controller.updateStatus(id, status);

    expect(service.updateStatus).toHaveBeenCalledWith(1, status);
    expect(result).toEqual(updatedLoan);
  });

  it('should return all loans', async () => {
    const loans = [
      { id: 1, status: LoanStatus.PENDING },
      { id: 2, status: LoanStatus.APPROVED },
    ];

    mockLoanService.findAll.mockResolvedValue(loans);

    const result = await controller.findAll();

    expect(service.findAll).toHaveBeenCalled();
    expect(result).toEqual(loans);
  });

  it('should return a loan by ID', async () => {
    const loan = { id: 1, status: LoanStatus.PENDING };
    mockLoanService.findOne.mockResolvedValue(loan);

    const result = await controller.findOne('1');

    expect(service.findOne).toHaveBeenCalledWith(1);
    expect(result).toEqual(loan);
  });
});

