import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './entities/vehicle.entity';
import { CreateVehicleDto } from './dto/create-vehicle.dto';

@Injectable()
export class VehicleService {
constructor(@InjectRepository(Vehicle) private repo: Repository<Vehicle>) {}


async create(dto: CreateVehicleDto) {
const vehicle = this.repo.create(dto as any);
return this.repo.save(vehicle);
}


async findAll() {
return this.repo.find({ relations: ['valuations', 'loanApplications'] });
}


async findById(id: number) {
const v = await this.repo.findOne({ where: { id }, relations: ['valuations', 'loanApplications'] });
if (!v) throw new NotFoundException('Vehicle not found');
return v;
}

  async findByVin(vin: string): Promise<Vehicle | null> {
    return this.repo.findOne({
      where: { vin },
      relations: ['valuations', 'loanApplications'],
    });
  }


}