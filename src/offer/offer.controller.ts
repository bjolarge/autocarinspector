import { Body, Controller, Post, Get } from '@nestjs/common';
import { ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { OfferService } from './offer.service';
import { CreateOfferDto } from './dto/create-offer.dto';


@ApiTags('offers')
@Controller('offers')
export class OfferController {
constructor(private offerService: OfferService) {}


@Post()
@ApiCreatedResponse({ description: 'Create an offer' })
create(@Body() dto: CreateOfferDto) {
return this.offerService.create(dto);
}


@Get()
findAll() {
return this.offerService.findAll();
}
}