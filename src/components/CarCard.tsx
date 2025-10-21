import { Eye, Tag } from 'lucide-react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
}

const CarCard = ({ car, onSelect }: CarCardProps) => {
  return (
    <div className="group bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-600/20 transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative overflow-hidden h-56">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-4 right-4">
          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {car.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{car.name}</h3>
        <p className="text-gray-400 mb-4">{car.model}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Tag className="w-5 h-5 text-red-600" />
            <span className="text-2xl font-bold text-white">{car.price}</span>
          </div>
        </div>

        <button
          onClick={() => onSelect(car)}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 group-hover:shadow-lg group-hover:shadow-red-600/50"
        >
          <Eye className="w-5 h-5" />
          <span>View Details</span>
        </button>
      </div>
    </div>
  );
};

export default CarCard;
