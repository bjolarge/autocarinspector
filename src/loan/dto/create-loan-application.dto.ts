import { IsEmail, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateLoanApplicationDto {
  @IsNumber()
  vehicleId: number;

  @IsNotEmpty()
  applicantName: string;

  @IsEmail()
  applicantEmail: string;

  @IsNumber()
  requestedAmount: number;
}
