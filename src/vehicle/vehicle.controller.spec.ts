import { Test, TestingModule } from '@nestjs/testing';
import { VehicleController } from './vehicle.controller';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';

describe('VehicleController', () => {
  let controller: VehicleController;
  let service: VehicleService;

  const mockVehicleService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VehicleController],
      providers: [
        {
          provide: VehicleService,
          useValue: mockVehicleService,
        },
      ],
    }).compile();

    controller = module.get<VehicleController>(VehicleController);
    service = module.get<VehicleService>(VehicleService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  //create
  it('should call service.create() with the correct dto', async () => {
    const dto: CreateVehicleDto = {
      vin: '1234',
      make: 'Toyota',
      model: 'Corolla',
      year: 2021,
    };
    const expected = { id: 1, ...dto };

    mockVehicleService.create.mockResolvedValue(expected);

    const result = await controller.create(dto);

    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expected);
  });

  //return findAll test
  it('should return all vehicles', async () => {
    const vehicles = [
      { id: 1, make: 'Toyota' },
      { id: 2, make: 'Honda' },
    ];

    mockVehicleService.findAll.mockResolvedValue(vehicles);

    const result = await controller.findAll();

    expect(service.findAll).toHaveBeenCalled();
    expect(result).toEqual(vehicles);
  });

  //return by ID
  it('should return a vehicle by ID', async () => {
    const vehicle = { id: 1, make: 'Toyota' };
    mockVehicleService.findById.mockResolvedValue(vehicle);

    const result = await controller.findOne(1);

    expect(service.findById).toHaveBeenCalledWith(1);
    expect(result).toEqual(vehicle);
  });
});

