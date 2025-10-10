import { IsNumber, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOfferDto {
@ApiProperty({ example: 1 })
@IsNumber()
loanId: number;

@ApiProperty({ example: 4000 })
@IsNumber()
amount: number;

@ApiProperty({ example: '12 months at 27% APR (based on Nigeria current interest rate)' })
@IsString()
@IsNotEmpty()
terms: string;
}