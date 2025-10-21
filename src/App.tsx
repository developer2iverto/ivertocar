import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CarsSection from './components/CarsSection';
import About from './components/About';
import Contact from './components/Contact';
import CarModal from './components/CarModal';
import { Car } from './types';

function App() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <CarsSection onSelectCar={setSelectedCar} />
      <About />
      <Contact />
      {selectedCar && (
        <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}
    </div>
  );
}

export default App;
