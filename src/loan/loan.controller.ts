import { Body, Controller, Post, Patch, Param, Get } from '@nestjs/common';
import { ApiTags, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { LoanService } from './loan.service';
import { CreateLoanApplicationDto } from './dto/create-loan-application.dto';
import { LoanStatus } from './entities/loan-application.entity';

@ApiTags('loans')
@Controller('loans')
export class LoanController {
  constructor(private readonly loanService: LoanService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Submit a loan application' })
  async apply(@Body() dto: CreateLoanApplicationDto) {
    return this.loanService.createLoanApplication(dto);
  }

  @Patch(':id/status')
  @ApiOkResponse({ description: 'Update loan status' })
  async updateStatus(@Param('id') id: string, @Body('status') status: LoanStatus) {
    return this.loanService.updateStatus(Number(id), status);
  }

  @Get()
  @ApiOkResponse({ description: 'Retrieve all loan applications' })
  async findAll() {
    return this.loanService.findAll();
  }

  // Get one loan by ID
  @Get(':id')
  @ApiOkResponse({ description: 'Retrieve loan by ID' })
  async findOne(@Param('id') id: string) {
    return this.loanService.findOne(Number(id));
  }
}
