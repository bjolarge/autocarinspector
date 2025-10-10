// import { Injectable, BadRequestException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { Valuation } from './entities/valuation.entity';
// import { VehicleService } from '../vehicle/vehicle.service';


// @Injectable()
// export class ValuationService {
// constructor(
// @InjectRepository(Valuation) private valuationRepo: Repository<Valuation>,
// private vehicleService: VehicleService,
// ) {}


// // Simulated valuation logic: base price by year + mileage adjustment
// async simulateValuation(vin: string, year?: number, mileage?: number) {
// // Use vehicle data if available
// const vehicle = (await this.vehicleService.findByVin(vin)) || null;
// const baseYear = year ?? vehicle?.year ?? new Date().getFullYear();
// let age = new Date().getFullYear() - baseYear;
// if (age < 0) age = 0;


// // base value: newer cars have higher base (this is an example heuristic)
// let base = 20000 - age * 1000;
// if (base < 2000) base = 2000;


// // mileage penalty
// const mil = mileage ?? vehicle?.mileage ?? 50000;
// const mileagePenalty = Math.floor(mil / 20000) * 1000;


// const estimated = Math.max(1000, base - mileagePenalty);


// const val = this.valuationRepo.create({ estimatedValue: estimated, source: 'simulated', vehicle: vehicle });
// return this.valuationRepo.save(val);
// }


// // Example placeholder for integrating RapidAPI or external VIN lookup
// // NOTE: This is a sample snippet — network calls are disabled in this repository by design.
// // To integrate RapidAPI VIN lookup (Jack Roe), you would use an HTTP client and call the API
// // and map the response into a Valuation record. See README for suggested implementation.
// async externalValuationSample(vin: string) {
// throw new BadRequestException('External valuation sample is not implemented in offline demo');
// }
// }

import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Valuation } from './entities/valuation.entity';
import { VehicleService } from '../vehicle/vehicle.service';
import axios from 'axios';

@Injectable()
export class ValuationService {
  constructor(
    @InjectRepository(Valuation) private valuationRepo: Repository<Valuation>,
    private vehicleService: VehicleService,
  ) {}

  // Fetch valuation details using RapidAPI VIN Lookup
  async getValuationFromRapidApi(vin: string) {
    try {
      const options = {
        method: 'GET',
        url: `https://${process.env.RAPIDAPI_HOST}/vehicle`,
        params: { vin },
        headers: {
          'x-rapidapi-key': process.env.RAPIDAPI_KEY,
          'x-rapidapi-host': process.env.RAPIDAPI_HOST,
        },
      };

      const response = await axios.request(options);
      const data = response.data;

      if (!data) {
        throw new BadRequestException('No valuation data found for this VIN.');
      }

      return data;
    } catch (error) {
      console.error('RapidAPI error:', error?.response?.data || error.message);
      throw new InternalServerErrorException('Failed to fetch valuation data from RapidAPI');
    }
  }

  // Save valuation result into DB
  async createValuationFromRapidApi(vin: string) {
    // 1️⃣ Check if vehicle exists
    const vehicle = await this.vehicleService.findByVin(vin);
    if (!vehicle) {
      throw new BadRequestException(`Vehicle with VIN ${vin} not found in database`);
    }

    // 2️⃣ Fetch external valuation
    const valuationData = await this.getValuationFromRapidApi(vin);

    // Example fields from the API — adjust to actual RapidAPI response structure
    const estimatedValue =
      valuationData?.price || valuationData?.estimated_value || 0;

    // 3️⃣ Save valuation
    const valuation = this.valuationRepo.create({
      estimatedValue,
      source: 'RapidAPI',
      vehicle,
    });

    return this.valuationRepo.save(valuation);
  }

  // Optional: fallback for simulated valuations
  async simulateValuation(vin: string, year?: number, mileage?: number) {
    const vehicle = (await this.vehicleService.findByVin(vin)) || null;
    const baseYear = year ?? vehicle?.year ?? new Date().getFullYear();
    let age = new Date().getFullYear() - baseYear;
    if (age < 0) age = 0;

    let base = 20000 - age * 1000;
    if (base < 2000) base = 2000;

    const mil = mileage ?? vehicle?.mileage ?? 50000;
    const mileagePenalty = Math.floor(mil / 20000) * 1000;
    const estimated = Math.max(1000, base - mileagePenalty);

    const val = this.valuationRepo.create({
      estimatedValue: estimated,
      source: 'simulated',
      vehicle,
    });

    return this.valuationRepo.save(val);
  }
}



