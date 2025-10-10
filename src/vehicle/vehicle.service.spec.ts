import { Test, TestingModule } from '@nestjs/testing';
import { VehicleService } from './vehicle.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Vehicle } from './entities/vehicle.entity';
import { NotFoundException } from '@nestjs/common';

const mockVehicleRepository = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
};

describe('VehicleService', () => {
  let service: VehicleService;
  let repo: typeof mockVehicleRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VehicleService,
        {
          provide: getRepositoryToken(Vehicle),
          useValue: mockVehicleRepository,
        },
      ],
    }).compile();

    service = module.get<VehicleService>(VehicleService);
    repo = module.get(getRepositoryToken(Vehicle));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // create test endoinnt
  it('should create and save a vehicle', async () => {
   const dto = {
  vin: '1234',
  make: 'Toyota',
  model: 'Corolla',
  year: 2021,
};
    const vehicle = { id: 1, ...dto };

    repo.create.mockReturnValue(vehicle);
    repo.save.mockResolvedValue(vehicle);

    const result = await service.create(dto);

    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalledWith(vehicle);
    expect(result).toEqual(vehicle);
  });

  //find All
  it('should return all vehicles with relations', async () => {
    const vehicles = [{ id: 1 }, { id: 2 }];
    repo.find.mockResolvedValue(vehicles);

    const result = await service.findAll();

    expect(repo.find).toHaveBeenCalledWith({
      relations: ['valuations', 'loanApplications'],
    });
    expect(result).toEqual(vehicles);
  });

  it('should return vehicle by id', async () => {
    const vehicle = { id: 1 };
    repo.findOne.mockResolvedValue(vehicle);

    const result = await service.findById(1);

    expect(repo.findOne).toHaveBeenCalledWith({
      where: { id: 1 },
      relations: ['valuations', 'loanApplications'],
    });
    expect(result).toEqual(vehicle);
  });

  it('should throw NotFoundException if vehicle not found', async () => {
    repo.findOne.mockResolvedValue(null);

    await expect(service.findById(99)).rejects.toThrow(NotFoundException);
  });

  it('should find vehicle by VIN', async () => {
    const vehicle = { id: 1, vin: 'ABC123' };
    repo.findOne.mockResolvedValue(vehicle);

    const result = await service.findByVin('ABC123');

    expect(repo.findOne).toHaveBeenCalledWith({
      where: { vin: 'ABC123' },
      relations: ['valuations', 'loanApplications'],
   });
    expect(result).toEqual(vehicle);
  });
});
