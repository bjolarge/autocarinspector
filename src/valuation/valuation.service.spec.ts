import { Test, TestingModule } from '@nestjs/testing';
import { ValuationService } from './valuation.service';
import { Repository } from 'typeorm';
import { Valuation } from './entities/valuation.entity';
import { VehicleService } from '../vehicle/vehicle.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException, InternalServerErrorException } from '@nestjs/common';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('ValuationService', () => {
  let service: ValuationService;
  let valuationRepo: jest.Mocked<Repository<Valuation>>;
  let vehicleService: jest.Mocked<VehicleService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ValuationService,
        {
          provide: getRepositoryToken(Valuation),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: VehicleService,
          useValue: {
            findByVin: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ValuationService>(ValuationService);
    valuationRepo = module.get(getRepositoryToken(Valuation));
    vehicleService = module.get(VehicleService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ------------------------------------
  // TEST 1: getValuationFromRapidApi()
  // ------------------------------------
  describe('getValuationFromRapidApi', () => {
    it('should return valuation data when RapidAPI call succeeds', async () => {
      const mockResponse = { data: { estimated_value: 25000 } };
      mockedAxios.request.mockResolvedValue(mockResponse);

      const result = await service.getValuationFromRapidApi('123VIN');

      expect(mockedAxios.request).toHaveBeenCalled();
      expect(result).toEqual(mockResponse.data);
    });

    it('should throw BadRequestException when data is missing', async () => {
      mockedAxios.request.mockResolvedValue({ data: null });

      await expect(service.getValuationFromRapidApi('123VIN')).rejects.toThrow(BadRequestException);
    });

    it('should throw InternalServerErrorException when API fails', async () => {
      mockedAxios.request.mockRejectedValue(new Error('Network error'));

      await expect(service.getValuationFromRapidApi('123VIN')).rejects.toThrow(InternalServerErrorException);
    });
  });

  // ------------------------------------
  // TEST 2: createValuationFromRapidApi()
  // ------------------------------------
  describe('createValuationFromRapidApi', () => {
    it('should create and save valuation when vehicle exists', async () => {
      const vin = '1HGCM82633A123456';
      const mockVehicle = { id: 1, vin } as any;
      const mockValuationData = { estimated_value: 18000 };
      const mockValuationEntity = { id: 1, estimatedValue: 18000, vehicle: mockVehicle };

      vehicleService.findByVin.mockResolvedValue(mockVehicle);
      jest.spyOn(service, 'getValuationFromRapidApi').mockResolvedValue(mockValuationData);
      valuationRepo.create.mockReturnValue(mockValuationEntity as any);
      valuationRepo.save.mockResolvedValue(mockValuationEntity as any);

      const result = await service.createValuationFromRapidApi(vin);

      expect(vehicleService.findByVin).toHaveBeenCalledWith(vin);
      expect(service.getValuationFromRapidApi).toHaveBeenCalledWith(vin);
      expect(valuationRepo.create).toHaveBeenCalledWith({
        estimatedValue: 18000,
        source: 'RapidAPI',
        vehicle: mockVehicle,
      });
      expect(valuationRepo.save).toHaveBeenCalledWith(mockValuationEntity);
      expect(result).toEqual(mockValuationEntity);
    });

    it('should throw BadRequestException if vehicle not found', async () => {
      vehicleService.findByVin.mockResolvedValue(null);

      await expect(service.createValuationFromRapidApi('BADVIN')).rejects.toThrow(BadRequestException);
    });
  });

  // ------------------------------------
  // TEST 3: simulateValuation()
  // ------------------------------------
  describe('simulateValuation', () => {
    it('should calculate estimated value and save it', async () => {
      const vin = '1HGCM82633A123456';
      const mockVehicle = { id: 1, vin, year: 2018, mileage: 40000 } as any;
      const mockValuationEntity = { id: 1, estimatedValue: 14000, vehicle: mockVehicle };

      vehicleService.findByVin.mockResolvedValue(mockVehicle);
      valuationRepo.create.mockReturnValue(mockValuationEntity as any);
      valuationRepo.save.mockResolvedValue(mockValuationEntity as any);

      const result = await service.simulateValuation(vin, 2018, 40000);

      expect(vehicleService.findByVin).toHaveBeenCalledWith(vin);
      expect(valuationRepo.create).toHaveBeenCalledWith({
        estimatedValue: expect.any(Number),
        source: 'simulated',
        vehicle: mockVehicle,
      });
      expect(result).toEqual(mockValuationEntity);
    });

    it('should handle missing vehicle gracefully', async () => {
      const vin = 'NOVIN';
      vehicleService.findByVin.mockResolvedValue(null);
      const mockValuationEntity = { id: 1, estimatedValue: 5000, vehicle: null };

      valuationRepo.create.mockReturnValue(mockValuationEntity as any);
      valuationRepo.save.mockResolvedValue(mockValuationEntity as any);

      const result = await service.simulateValuation(vin, 2022, 60000);
      expect(result).toEqual(mockValuationEntity);
    });
  });
});
