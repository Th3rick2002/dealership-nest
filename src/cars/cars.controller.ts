import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseUUIDPipe
} from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto, UpdateCarDto } from './DTO';

@Controller('cars')
export class CarsController {

  constructor(
    private readonly carsService: CarsService
  ) {}

  @Get()
  getAllCars() {
    return this.carsService.findAllCars();
  }

  @Get(':id')
  getCarById( @Param('id', ParseUUIDPipe) id: string) {
    return this.carsService.findOneCarById( id );
  }

  @Post()
  createCar( @Body() createCarDTO: CreateCarDto ){
    return this.carsService.create( createCarDTO );
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCarDTO: UpdateCarDto
  ){
    return this.carsService.update( id, updateCarDTO );
  }

  @Delete(':id')
  deleteCar( @Param('id', ParseUUIDPipe) id: string){
    return this.carsService.delete( id );
  }
}
