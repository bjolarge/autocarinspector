import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';


@ApiTags('vehicles')
@Controller('vehicles')
export class VehicleController {
constructor(private service: VehicleService) {}


@Post()
@ApiCreatedResponse({ description: 'Vehicle ingested' })
create(@Body() dto: CreateVehicleDto) {
return this.service.create(dto);
}


@Get()
findAll() {
return this.service.findAll();
}


@Get(':id')
findOne(@Param('id') id: number) {
return this.service.findById(Number(id));
}
}