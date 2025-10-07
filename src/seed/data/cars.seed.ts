import { Car } from "../../cars/interfaces/car.interface";
import { v4 as uuid } from "uuid";

export const CAR_SEED: Car[] = [
  {
    id: uuid(),
    brand: "Toyota",
    model: "Coralla",
  },
  {
    id: uuid(),
    brand: "Honda",
    model: "Civic",
  },
  {
    id: uuid(),
    brand: "Jeep",
    model: "Cherokee",
  },
];
