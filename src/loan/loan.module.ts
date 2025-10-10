import { Module } from '@nestjs/common';
import { LoanService } from './loan.service';
import { LoanController } from './loan.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoanApplication } from './entities/loan-application.entity';
import { VehicleModule } from 'src/vehicle/vehicle.module';
import { Vehicle } from 'src/vehicle/entities/vehicle.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LoanApplication,Vehicle]), VehicleModule],
  controllers: [LoanController],
  providers: [LoanService],
  exports:[LoanService]
})
export class LoanModule {}
