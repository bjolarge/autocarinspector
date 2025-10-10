import { IsEnum } from 'class-validator';

 enum LoanStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}
export class UpdateLoanStatusDto {
  @IsEnum(LoanStatus)
  status: LoanStatus
}




