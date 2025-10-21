import { useState } from 'react';
import { Car, CarCategory } from '../types';
import { cars } from '../data/cars';
import CarCard from './CarCard';

interface CarsSectionProps {
  onSelectCar: (car: Car) => void;
}

const CarsSection = ({ onSelectCar }: CarsSectionProps) => {
  const [activeCategory, setActiveCategory] = useState<CarCategory>('All');

  const categories: CarCategory[] = ['All', 'SUV', 'Sedan', 'Sports', 'Electric'];

  const filteredCars = activeCategory === 'All'
    ? cars
    : cars.filter(car => car.category === activeCategory);

  return (
    <section id="cars" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-red-600">Collection</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Browse through our premium selection of luxury vehicles
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} onSelect={onSelectCar} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarsSection;
