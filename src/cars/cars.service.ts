import { Injectable, NotFoundException, Param } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuid } from 'uuid'
import { CreateCarDto } from './DTO';
import { UpdateCarDto } from './DTO';

@Injectable()
export class CarsService {

  private cars: Car[] = [
    {
      id: uuid(),
      brand: 'Toyota',
      model: 'Coralla'
    },
    {
      id: uuid(),
      brand: 'Honda',
      model: 'Civic'
    },
    {
      id: uuid(),
      brand: 'Jeep',
      model: 'Cherokee'
    }
  ]

  findAllCars() {
    return this.cars
  }

  findOneCarById( id: string) {
    const car = this.cars.find( car => car.id === id );

    if (!car) throw new NotFoundException(`Car with id ${id} not found`)

    return car;
  }

  create(createCarDto: CreateCarDto) {
    const car: Car= {
      id: uuid(),
      ...createCarDto
    }

    this.cars.push( car );

    return car
  }

  update(id: string, updateCarDto: UpdateCarDto) {
    let carDB = this.findOneCarById( id );

    this.cars = this.cars.map( car => {
      if (car.id === id) {
        carDB = { ...carDB, ...updateCarDto, id };
        return carDB;
      }
      return car;
    })
    return carDB;
  }

  delete(id: string) {
     let car = this.findOneCarById( id );
    console.log(car);
     this.cars = this.cars.filter( car => car.id !== id );
  }
}
