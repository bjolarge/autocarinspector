import { IsString, IsNotEmpty, IsEmail, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class CreateLoanDto {
@ApiProperty({ example: '1HGCM82633A004352' })
@IsString()
@IsNotEmpty()
vin: string;

@ApiProperty({ example: 'John Adekola' })
@IsString()
@IsNotEmpty()
applicantName: string;


@ApiProperty({ example: 'folashade@pallog.com' })
@IsEmail()
applicantEmail: string;


@ApiProperty({ example: 5000 })
@IsNumber()
requestedAmount: number;
}