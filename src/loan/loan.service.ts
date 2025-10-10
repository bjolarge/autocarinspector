// import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { LoanApplication, LoanStatus } from './entities/loan-application.entity';
// import { VehicleService } from '../vehicle/vehicle.service';
// import { CreateLoanDto } from './dto/create-loan.dto';
// import { CreateLoanApplicationDto } from './dto/create-loan-application.dto';

// export class LoanService {
// constructor(
// @InjectRepository(LoanApplication) private repo: Repository<LoanApplication>,
// private vehicleService: VehicleService,
// ) {}


// // Basic eligibility checks: requestedAmount <= valuation * 0.8 and applicant email contains '@'
// // async apply(dto: CreateLoanDto) {
// // // find or create vehicle
// // let vehicle = await this.vehicleService.findByVin(dto.vin);
// // if (!vehicle) {
// // const vehicle = await this.repo.findOne({ where: { id: vehicleId } });
// // }


// // // here we attempt to use the latest valuation for eligibility; simplified for demo
// // const valuations = await (vehicle as any).valuations || [];
// // const latestVal = valuations.length ? valuations[valuations.length - 1].estimatedValue : 0;


// // // If no valuation in DB, run a simulated valuation (in real system you'd fetch or compute it first)
// // const effectiveVal = latestVal || 10000;


// // if (dto.requestedAmount > effectiveVal * 0.8) {
// // throw new BadRequestException('Requested amount exceeds 80% of vehicle value — ineligible');
// // }


// // const loan = this.repo.create({
// // vehicle,
// // applicantName: dto.applicantName,
// // applicantEmail: dto.applicantEmail,
// // requestedAmount: dto.requestedAmount,
// // status: LoanStatus.PENDING,
// // });


// // return this.repo.save(loan);
// // }

//   async createLoanApplication(dto: CreateLoanApplicationDto): Promise<LoanApplication> {
//     const vehicle = await this.repo.findOne({
//       where: { id: dto.vehicleId },
//     });

//     if (!vehicle) {
//       throw new NotFoundException(`Vehicle with ID ${dto.vehicleId} not found`);
//     }

//     const loan = this.repo.create({
//       vehicle,
//       applicantName: dto.applicantName,
//       applicantEmail: dto.applicantEmail,
//       requestedAmount: dto.requestedAmount,
//     });

//     return await this.repo.save(loan);
//   } 
// }

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoanApplication, LoanStatus } from './entities/loan-application.entity';
import { Vehicle } from '../vehicle/entities/vehicle.entity';
import { CreateLoanApplicationDto } from './dto/create-loan-application.dto';

@Injectable()
export class LoanService {
  constructor(
    @InjectRepository(LoanApplication)
    private readonly loanRepository: Repository<LoanApplication>,
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
  ) {}

  async createLoanApplication(dto: CreateLoanApplicationDto): Promise<LoanApplication> {
    const vehicle = await this.vehicleRepository.findOne({
      where: { id: dto.vehicleId },
    });

    if (!vehicle) {
      throw new NotFoundException(`Vehicle with ID ${dto.vehicleId} not found`);
    }

    const loan = this.loanRepository.create({
      vehicle,
      applicantName: dto.applicantName,
      applicantEmail: dto.applicantEmail,
      requestedAmount: dto.requestedAmount,
    });

    return await this.loanRepository.save(loan);
  }

  async updateStatus(id: number, status: LoanStatus): Promise<LoanApplication> {
    const loan = await this.loanRepository.findOne({
      where: { id },
      relations: ['vehicle'],
    });

    if (!loan) {
      throw new NotFoundException(`Loan with ID ${id} not found`);
    }

    loan.status = status;
    return await this.loanRepository.save(loan);
  }

  async findAll(): Promise<LoanApplication[]> {
    return await this.loanRepository.find({ relations: ['vehicle'] });
  }

  async findOne(id: number): Promise<LoanApplication> {
    const loan = await this.loanRepository.findOne({
      where: { id },
      relations: ['vehicle'],
    });

    if (!loan) {
      throw new NotFoundException(`Loan with ID ${id} not found`);
    }

    return loan;
  }
}
