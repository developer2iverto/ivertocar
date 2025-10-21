import { Car } from '../types';

export const cars: Car[] = [
  {
    id: 1,
    name: 'Phantom Elite',
    model: '2024',
    category: 'Sedan',
    price: '$89,999',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: '3.0L V6 Twin-Turbo',
      horsepower: '450 HP',
      acceleration: '0-60 mph in 4.2s',
      topSpeed: '180 mph',
      transmission: '8-Speed Automatic'
    },
    availability: 'In Stock',
    description: 'Experience luxury and performance in perfect harmony with the Phantom Elite sedan.'
  },
  {
    id: 2,
    name: 'Thunder X',
    model: '2024',
    category: 'SUV',
    price: '$75,500',
    image: 'https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: '2.5L Turbocharged',
      horsepower: '380 HP',
      acceleration: '0-60 mph in 5.1s',
      topSpeed: '155 mph',
      transmission: '9-Speed Automatic'
    },
    availability: 'In Stock',
    description: 'The perfect blend of luxury and capability for the modern adventurer.'
  },
  {
    id: 3,
    name: 'Velocity RS',
    model: '2024',
    category: 'Sports',
    price: '$125,000',
    image: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: '5.0L V8',
      horsepower: '650 HP',
      acceleration: '0-60 mph in 3.2s',
      topSpeed: '210 mph',
      transmission: '7-Speed Dual-Clutch'
    },
    availability: 'Limited Edition',
    description: 'Pure adrenaline in automotive form. The Velocity RS redefines performance.'
  },
  {
    id: 4,
    name: 'EcoDrive Pro',
    model: '2024',
    category: 'Electric',
    price: '$68,900',
    image: 'https://images.pexels.com/photos/110844/pexels-photo-110844.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: 'Dual Electric Motors',
      horsepower: '420 HP',
      acceleration: '0-60 mph in 3.8s',
      topSpeed: '145 mph',
      transmission: 'Single-Speed Direct Drive'
    },
    availability: 'Pre-Order',
    description: 'The future of driving is here. Zero emissions, infinite possibilities.'
  },
  {
    id: 5,
    name: 'Apex GT',
    model: '2024',
    category: 'Sports',
    price: '$159,000',
    image: 'https://images.pexels.com/photos/2127733/pexels-photo-2127733.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: '4.0L V8 Twin-Turbo',
      horsepower: '720 HP',
      acceleration: '0-60 mph in 2.8s',
      topSpeed: '220 mph',
      transmission: '8-Speed Dual-Clutch'
    },
    availability: 'In Stock',
    description: 'Track-ready performance meets everyday usability in this masterpiece.'
  },
  {
    id: 6,
    name: 'Urban Cruiser',
    model: '2024',
    category: 'SUV',
    price: '$52,900',
    image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: '2.0L Turbocharged',
      horsepower: '280 HP',
      acceleration: '0-60 mph in 6.5s',
      topSpeed: '130 mph',
      transmission: '8-Speed Automatic'
    },
    availability: 'In Stock',
    description: 'Navigate city streets with style and comfort in the Urban Cruiser.'
  },
  {
    id: 7,
    name: 'Executive S',
    model: '2024',
    category: 'Sedan',
    price: '$95,500',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: '3.5L V6 Hybrid',
      horsepower: '500 HP',
      acceleration: '0-60 mph in 4.5s',
      topSpeed: '170 mph',
      transmission: '10-Speed Automatic'
    },
    availability: 'In Stock',
    description: 'Where business class meets first class. The Executive S delivers sophistication.'
  },
  {
    id: 8,
    name: 'Volt Thunder',
    model: '2024',
    category: 'Electric',
    price: '$82,000',
    image: 'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      engine: 'Tri-Motor Electric',
      horsepower: '580 HP',
      acceleration: '0-60 mph in 3.1s',
      topSpeed: '160 mph',
      transmission: 'Single-Speed Direct Drive'
    },
    availability: 'In Stock',
    description: 'Electric power meets premium luxury. Experience the future today.'
  }
];
