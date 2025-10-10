import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class CreateVehicleDto {
@ApiProperty({ example: '1HGCM82633A004352' })
@IsString()
@IsNotEmpty()
vin: string;


@ApiProperty({ example: 'Toyota' })
@IsString()
make: string;


@ApiProperty({ example: 'Corolla' })
@IsString()
model: string;


@ApiProperty({ example: 2015  })
@IsNumber()
year: number;


@ApiProperty({ example: 75000, required: false })
@IsOptional()
@IsNumber()
mileage?: number;
}