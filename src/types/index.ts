export interface Car {
  id: number;
  name: string;
  model: string;
  category: 'SUV' | 'Sedan' | 'Sports' | 'Electric';
  price: string;
  image: string;
  specs: {
    engine: string;
    horsepower: string;
    acceleration: string;
    topSpeed: string;
    transmission: string;
  };
  availability: string;
  description: string;
}

export type CarCategory = 'All' | 'SUV' | 'Sedan' | 'Sports' | 'Electric';
