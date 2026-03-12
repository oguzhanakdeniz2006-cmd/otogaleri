import { Vehicle } from './types';

export const vehicles: Vehicle[] = [
  {
    id: '1',
    brand: 'Mercedes-Benz',
    model: 'AMG GT 63 S',
    year: 2024,
    mileage: 1500,
    price: 189000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Obsidian Black Metallic',
    engine: '4.0L V8 Biturbo',
    horsepower: 630,
    specs: ['0-100 km/h: 3.2s', 'Top Speed: 315 km/h', '4MATIC+ All-Wheel Drive', 'AIRMATIC Suspension'],
    features: ['Panoramic Sunroof', 'Burmester 3D Surround Sound', 'Head-Up Display', 'Driving Assistance Package', 'Nappa Leather', 'Ambient Lighting', 'Wireless Charging', '360° Camera'],
    description: 'The Mercedes-AMG GT 63 S represents the pinnacle of performance luxury. With its handcrafted 4.0L V8 biturbo engine delivering 630 horsepower, this four-door coupe combines extraordinary power with refined elegance. The aggressive yet sophisticated design language showcases Mercedes-Benz\'s commitment to automotive excellence.',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'
    ],
    featured: true,
    status: 'Available'
  },
  {
    id: '2',
    brand: 'BMW',
    model: 'M8 Competition',
    year: 2024,
    mileage: 2800,
    price: 165000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Alpine White',
    engine: '4.4L V8 TwinPower Turbo',
    horsepower: 625,
    specs: ['0-100 km/h: 3.2s', 'Top Speed: 250 km/h', 'xDrive All-Wheel Drive', 'M Sport Differential'],
    features: ['BMW Individual Interior', 'Bowers & Wilkins Diamond Sound', 'Driving Assistance Professional', 'Glass Sliding Roof', 'Executive Package', 'Carbon Fiber Interior Trim', 'Heated & Cooled Cupholders', 'Gesture Control'],
    description: 'The BMW M8 Competition is a masterpiece of performance and luxury. Its twin-turbocharged V8 engine produces 625 horsepower, propelling this grand tourer from 0-100 km/h in just 3.2 seconds. Every detail has been meticulously crafted to deliver an unparalleled driving experience.',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80'
    ],
    featured: true,
    status: 'Available'
  },
  {
    id: '3',
    brand: 'Porsche',
    model: '911 Turbo S',
    year: 2024,
    mileage: 900,
    price: 215000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'GT Silver Metallic',
    engine: '3.8L Flat-6 Twin-Turbo',
    horsepower: 650,
    specs: ['0-100 km/h: 2.7s', 'Top Speed: 330 km/h', 'PDK 8-Speed', 'Sport Chrono Package'],
    features: ['Sport Exhaust System', 'Carbon Fiber Interior', 'Burmester High-End Sound', 'Lane Change Assist', 'PDLS+ Matrix LED', 'Adaptive Sports Seats', 'Chrono Package', 'Rear Axle Steering'],
    description: 'The Porsche 911 Turbo S is the ultimate expression of automotive engineering. With 650 horsepower from its flat-six twin-turbo engine and launch control, it achieves breathtaking acceleration. The interior blends traditional craftsmanship with cutting-edge technology.',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&q=80'
    ],
    featured: true,
    status: 'Available'
  },
  {
    id: '4',
    brand: 'Audi',
    model: 'RS e-tron GT',
    year: 2024,
    mileage: 1200,
    price: 148000,
    currency: 'USD',
    fuelType: 'Electric',
    transmission: 'Automatic',
    color: 'Mythos Black Metallic',
    engine: 'Dual Motor AWD',
    horsepower: 646,
    specs: ['0-100 km/h: 3.3s', 'Top Speed: 250 km/h', 'Range: 488 km', '800V Architecture'],
    features: ['Virtual Cockpit Plus', 'Bang & Olufsen 3D Sound', 'Panoramic Glass Roof', 'Air Suspension', 'Matrix LED Headlights', 'Audi Connect', 'Head-Up Display', 'Parking Assistant Plus'],
    description: 'The Audi RS e-tron GT represents the future of performance electric vehicles. With 646 horsepower from its dual-motor setup and the practicality of a four-door grand tourer, it proves that electric mobility can be both exhilarating and luxurious.',
    images: [
      'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81d?w=1200&q=80',
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=80',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=80'
    ],
    featured: true,
    status: 'Available'
  },
  {
    id: '5',
    brand: 'Mercedes-Benz',
    model: 'S-Class Maybach S 680',
    year: 2024,
    mileage: 600,
    price: 285000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Designo Diamond White',
    engine: '6.0L V12 Biturbo',
    horsepower: 612,
    specs: ['0-100 km/h: 4.5s', 'Top Speed: 250 km/h', '4MATIC All-Wheel Drive', 'E-ACTIVE BODY CONTROL'],
    features: ['Maybach Exclusive Nappa Leather', 'Rear Seat Package', 'Chauffeur Package', 'Burmester High-End 4D Sound', 'Power Rear Seats', 'Folding Tables', 'Refrigerator', 'First-Class Rear Compartment'],
    description: 'The Mercedes-Maybach S 680 represents the absolute pinnacle of automotive luxury. Its handcrafted V12 engine and whisper-quiet cabin create an experience akin to private jet travel. Every surface exudes quality, every feature designed for the most discerning clientele.',
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=80'
    ],
    featured: true,
    status: 'Available'
  },
  {
    id: '6',
    brand: 'BMW',
    model: 'X7 M60i',
    year: 2024,
    mileage: 3500,
    price: 132000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Carbon Black Metallic',
    engine: '4.4L V8 TwinPower Turbo',
    horsepower: 530,
    specs: ['0-100 km/h: 4.7s', 'Top Speed: 250 km/h', 'xDrive All-Wheel Drive', 'Air Suspension'],
    features: ['Third Row Seating', 'Panoramic Sky Lounge Roof', 'Bowers & Wilkins Diamond Sound', 'Executive Drive Pro', 'Ambient Air Package', 'Massage Seats', 'Wireless Charging', 'Driving Assistant Professional'],
    description: 'The BMW X7 M60i combines the presence of a luxury SUV with the performance expected from the M division. Its powerful V8 engine and sophisticated xDrive system deliver effortless progress, while the spacious interior pampers all seven passengers.',
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=1200&q=80'
    ],
    featured: false,
    status: 'Available'
  },
  {
    id: '7',
    brand: 'Land Rover',
    model: 'Range Rover Autobiography',
    year: 2024,
    mileage: 2200,
    price: 155000,
    currency: 'USD',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    color: 'Santorini Black',
    engine: '4.4L V8 Twin Turbo Diesel',
    horsepower: 350,
    specs: ['0-100 km/h: 6.1s', 'Top Speed: 234 km/h', 'Terrain Response 2', 'All-Wheel Drive'],
    features: ['Executive Class Seating', 'Meridian Signature Sound', 'Panoramic Roof', 'Air Suspension', 'Head-Up Display', 'Night Vision', '360° Surround Camera', 'Massage Seats'],
    description: 'The Range Rover Autobiography is the definitive luxury SUV. Its legendary off-road capability is matched only by its opulent interior. From the handcrafted wood veneers to the power-reclining seats, every element celebrates British craftsmanship.',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&q=80',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=80',
      'https://images.unsplash.com/photo-1494905998402-395d579af97f?w=1200&q=80'
    ],
    featured: false,
    status: 'Available'
  },
  {
    id: '8',
    brand: 'Audi',
    model: 'Q8 Sportback e-tron',
    year: 2024,
    mileage: 1800,
    price: 98000,
    currency: 'USD',
    fuelType: 'Electric',
    transmission: 'Automatic',
    color: 'Daytona Gray Pearlescent',
    engine: 'Dual Motor AWD',
    horsepower: 408,
    specs: ['0-100 km/h: 5.6s', 'Top Speed: 200 km/h', 'Range: 582 km', '150kW Fast Charging'],
    features: ['Virtual Cockpit', 'Bang & Olufsen Sound', 'Panoramic Glass Roof', 'Air Suspension', 'Matrix LED', 'Parking Assistant', 'Lane Departure Warning', 'Wireless Charging'],
    description: 'The Audi Q8 Sportback e-tron embodies progress without compromise. Its elegant Sportback silhouette houses cutting-edge electric technology, delivering sustainable luxury with the performance and refinement expected from the four rings.',
    images: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80'
    ],
    featured: false,
    status: 'Available'
  },
  {
    id: '9',
    brand: 'Porsche',
    model: 'Cayenne Turbo GT',
    year: 2024,
    mileage: 1400,
    price: 178000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Neptune Blue',
    engine: '4.0L V8 Twin-Turbo',
    horsepower: 640,
    specs: ['0-100 km/h: 3.3s', 'Top Speed: 300 km/h', 'Sport Chrono Package', 'Porsche Torque Vectoring'],
    features: ['Ceramic Composite Brakes', 'Carbon Fiber Package', 'Adaptive Sports Seats', 'Burmester Sound', 'PDLS+ LED', 'Lane Change Assist', 'Head-Up Display', 'Panoramic Roof'],
    description: 'The Porsche Cayenne Turbo GT is the most powerful Cayenne ever built. With 640 horsepower and a chassis tuned for performance, it combines the versatility of an SUV with the heart of a sports car.',
    images: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&q=80'
    ],
    featured: false,
    status: 'Available'
  },
  {
    id: '10',
    brand: 'Jaguar',
    model: 'F-PACE SVR',
    year: 2024,
    mileage: 2500,
    price: 92000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Santorini Black',
    engine: '5.0L V8 Supercharged',
    horsepower: 550,
    specs: ['0-100 km/h: 4.0s', 'Top Speed: 286 km/h', 'Intelligent Driveline Dynamics', 'Adaptive Dynamics'],
    features: ['Configurable Dynamics', 'Meridian Sound System', 'Panoramic Roof', 'Carbon Fiber Trim', 'Performance Seats', 'Head-Up Display', '360° Parking Aid', 'Wireless Charging'],
    description: 'The Jaguar F-PACE SVR is a performance SUV that ignites the senses. Its supercharged V8 engine delivers 550 horsepower with a soundtrack that stirs the soul. The handling is precise, the acceleration visceral, and the presence unmistakable.',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&q=80',
      'https://images.unsplash.com/photo-1494905998402-395d579af97f?w=1200&q=80',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=80'
    ],
    featured: false,
    status: 'Available'
  },
  {
    id: '11',
    brand: 'Mercedes-Benz',
    model: 'G-Wagon G 63 AMG',
    year: 2024,
    mileage: 1100,
    price: 225000,
    currency: 'USD',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Designo Night Black Magno',
    engine: '4.0L V8 Biturbo',
    horsepower: 585,
    specs: ['0-100 km/h: 4.5s', 'Top Speed: 220 km/h', '4MATIC All-Wheel Drive', 'Low Range Transfer Case'],
    features: ['AMG Performance Seats', 'Burmester Surround Sound', 'Night Package', 'Exterior Carbon Fiber', 'Heated Steering Wheel', 'Multicontour Seats', '360° Camera', 'Distronic Plus'],
    description: 'The Mercedes-AMG G 63 is an icon reimagined. Its boxy silhouette conceals a sophisticated twin-turbo V8 that propels this off-road legend to supercar speeds. Inside, modern luxury meets timeless design in perfect harmony.',
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=80'
    ],
    featured: true,
    status: 'Available'
  },
  {
    id: '12',
    brand: 'BMW',
    model: 'i7 xDrive60',
    year: 2024,
    mileage: 800,
    price: 145000,
    currency: 'USD',
    fuelType: 'Electric',
    transmission: 'Automatic',
    color: 'BMW Individual Tanzanite Blue',
    engine: 'Dual Motor AWD',
    horsepower: 544,
    specs: ['0-100 km/h: 4.7s', 'Top Speed: 240 km/h', 'Range: 625 km', '195kW Charging'],
    features: ['Executive Lounge', 'Theater Screen', 'Bowers & Wilkins Diamond', 'Sky Lounge Roof', 'Massage Seats', 'Automated Parking', 'Driving Assistant Pro', 'Executive Drive Pro'],
    description: 'The BMW i7 xDrive60 redefines electric luxury. Its imposing presence and innovative technology create a sanctuary on wheels. From the theater screen to the executive lounge seating, every journey becomes an experience.',
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'
    ],
    featured: false,
    status: 'Available'
  }
];

export const brands = ['All', 'Mercedes-Benz', 'BMW', 'Porsche', 'Audi', 'Land Rover', 'Jaguar'];
export const fuelTypes = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid'];
export const years = ['All', '2024', '2023', '2022', '2021', '2020'];

export const formatPrice = (price: number, currency: string = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatMileage = (mileage: number) => {
  return new Intl.NumberFormat('en-US').format(mileage);
};
