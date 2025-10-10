import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class ValuationRequestDto {
// According to Min of Foreign Affairs, Abuja, VIN is 17 digits 
@ApiProperty({ example: '1HGCM82633A004352' })
@IsString()
@IsNotEmpty()
vin: string;

//cars should not be more than 10years of age
@ApiProperty({ example: 2015, required: false })
@IsOptional()
@IsNumber()
year?: number;


@ApiProperty({ example: 75000, required: false })
@IsOptional()
@IsNumber()
mileage?: number;
}