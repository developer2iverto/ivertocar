import { X, Gauge, Zap, Wind, Settings } from 'lucide-react';
import { Car } from '../types';

interface CarModalProps {
  car: Car;
  onClose: () => void;
}

const CarModal = ({ car, onClose }: CarModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fadeIn">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn">
        <div className="relative">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-80 object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="absolute bottom-4 left-6">
            <span className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold">
              {car.availability}
            </span>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">{car.name}</h2>
              <p className="text-gray-400 text-lg">{car.model}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-red-600">{car.price}</p>
              <p className="text-gray-400">Starting price</p>
            </div>
          </div>

          <p className="text-gray-300 text-lg mb-8">{car.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <Settings className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-semibold text-white">Engine</h3>
              </div>
              <p className="text-gray-300">{car.specs.engine}</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <Zap className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-semibold text-white">Horsepower</h3>
              </div>
              <p className="text-gray-300">{car.specs.horsepower}</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <Gauge className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-semibold text-white">Acceleration</h3>
              </div>
              <p className="text-gray-300">{car.specs.acceleration}</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <Wind className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-semibold text-white">Top Speed</h3>
              </div>
              <p className="text-gray-300">{car.specs.topSpeed}</p>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl mt-6">
            <h3 className="text-xl font-semibold text-white mb-3">Transmission</h3>
            <p className="text-gray-300">{car.specs.transmission}</p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Book Test Drive
            </button>
            <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300">
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarModal;
