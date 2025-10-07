import { Injectable } from '@nestjs/common';
import { CAR_SEED } from './data/cars.seed';
import { BRANDS_SEED } from './data/brands.seed';
import { CarsService } from '../cars/cars.service';
import { BrandsService } from '../brands/brands.service';

@Injectable()
export class SeedService {

  constructor(
    private readonly carsService: CarsService,
    private readonly brandsService: BrandsService,
  ) {}

  populateDB() {
    this.carsService.fillCarsWitchSeedData( CAR_SEED );
    this.brandsService.fillBrandsWitchSeedData( BRANDS_SEED );
    return 'Seed executed successfully';
  }
}
