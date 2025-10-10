import { Test, TestingModule } from '@nestjs/testing';
import { ValuationController } from './valuation.controller';
import { ValuationService } from './valuation.service';
import { ValuationRequestDto } from './dto/valuation-request.dto';

describe('ValuationController', () => {
  let controller: ValuationController;
  let service: ValuationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ValuationController],
      providers: [
        {
          provide: ValuationService,
          useValue: {
            simulateValuation: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<ValuationController>(ValuationController);
    service = module.get<ValuationService>(ValuationService);
  });

  describe('requestValuation', () => {
    it('should call simulateValuation with correct parameters and return the result', async () => {
      const dto: ValuationRequestDto = {
        vin: '1HGCM82633A123456',
        year: 2020,
        mileage: 45000,
      };

      const expectedResult = {
        vin: dto.vin,
        estimatedValue: 15000,
        depreciationRate: 0.12,
      };

      jest.spyOn(service, 'simulateValuation').mockResolvedValue(expectedResult as any);

      const result = await controller.requestValuation(dto);

      expect(service.simulateValuation).toHaveBeenCalledWith(dto.vin, dto.year, dto.mileage);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('getOne', () => {
    it('should return object containing id', () => {
      const id = 10;
      const result = controller.getOne(id);
      expect(result).toEqual({ id });
    });
  });
});
