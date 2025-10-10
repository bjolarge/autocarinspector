import { IsNumber, IsNotEmpty, IsPositive } from 'class-validator';

export class CreateValuationDto {
  @IsNumber()
  @IsNotEmpty()
  vehicleId: number;

  @IsNumber()
  @IsPositive()
  estimatedValue: number;
}
