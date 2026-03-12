export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  price: number;
  currency: string;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual' | 'Semi-Auto';
  color: string;
  engine: string;
  horsepower: number;
  specs: string[];
  features: string[];
  description: string;
  images: string[];
  featured: boolean;
  status: 'Available' | 'Reserved' | 'Sold';
}

export type Brand = 'BMW' | 'Mercedes-Benz' | 'Audi' | 'Porsche' | 'Land Rover' | 'Jaguar';

export interface FilterState {
  brand: string;
  year: number | null;
  fuelType: string;
  priceRange: [number, number];
}
