import { Test, TestingModule } from '@nestjs/testing';
import { OfferController } from './offer.controller';
import { OfferService } from './offer.service';
import { CreateOfferDto } from './dto/create-offer.dto';
import { Offer } from './entities/offer.entity';

describe('OfferController', () => {
  let controller: OfferController;
  let service: OfferService;

  const mockOfferService = {
    create: jest.fn(),
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OfferController],
      providers: [{ provide: OfferService, useValue: mockOfferService }],
    }).compile();

    controller = module.get<OfferController>(OfferController);
    service = module.get<OfferService>(OfferService);
  });

  it('should create an offer', async () => {
    const dto: CreateOfferDto = {
      loanId: 1,
      amount: 4000,
      terms: '12 months at 27% APR (based on Nigeria current interest rate)',
    };

    const expectedResult = {
      id: 1,
      amount: 4000,
      terms: '12 months at 27% APR (based on Nigeria current interest rate)',
      loan: { id: dto.loanId },
      createdAt: new Date(),
    } as unknown as Offer;

    mockOfferService.create.mockResolvedValue(expectedResult);

    const result = await controller.create(dto);
    expect(result).toEqual(expectedResult);
    expect(mockOfferService.create).toHaveBeenCalledWith(dto);
  });

  it('should return all offers', async () => {
    const offers = [
      {
        id: 1,
        amount: 4000,
        terms: '12 months at 27% APR (based on Nigeria current interest rate)',
        loan: { id: 1 },
        createdAt: new Date(),
      },
    ] as unknown as Offer[];

    mockOfferService.findAll.mockResolvedValue(offers);

    const result = await controller.findAll();
    expect(result).toEqual(offers);
    expect(mockOfferService.findAll).toHaveBeenCalled();
  });
});

