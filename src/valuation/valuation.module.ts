import { Module } from '@nestjs/common';
import { ValuationService } from './valuation.service';
import { ValuationController } from './valuation.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Valuation } from './entities/valuation.entity';
import { VehicleModule } from '../vehicle/vehicle.module';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports:[ConfigModule, HttpModule, TypeOrmModule.forFeature([Valuation]), VehicleModule],
  controllers: [ValuationController],
  providers: [ValuationService],
  exports:[ValuationService]
})
export class ValuationModule {}
