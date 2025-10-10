import { Body, Controller, Post, Get, Param } from '@nestjs/common';
import { ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { ValuationService } from './valuation.service';
import { ValuationRequestDto } from './dto/valuation-request.dto';


@ApiTags('valuation')
@Controller('valuation')
export class ValuationController {
constructor(private valuationService: ValuationService) {}


@Post('request')
@ApiCreatedResponse({ description: 'Returns a valuation record' })
requestValuation(@Body() dto: ValuationRequestDto) {
return this.valuationService.simulateValuation(dto.vin, dto.year, dto.mileage);
}


@Get(':id')
getOne(@Param('id') id: number) {
// simplified for demo
return { id };
}
}