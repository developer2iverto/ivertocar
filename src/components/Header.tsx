import { useState, useEffect } from 'react';
import { Menu, X, Car } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Car className="w-8 h-8 text-red-600" />
            <span className="text-2xl font-bold text-white">ELITE<span className="text-red-600">MOTORS</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('hero')} className="text-white hover:text-red-600 transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('cars')} className="text-white hover:text-red-600 transition-colors font-medium">
              Cars
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-red-600 transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-red-600 transition-colors font-medium">
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 animate-fadeIn">
            <button onClick={() => scrollToSection('hero')} className="block w-full text-left text-white hover:text-red-600 transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('cars')} className="block w-full text-left text-white hover:text-red-600 transition-colors font-medium">
              Cars
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left text-white hover:text-red-600 transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-white hover:text-red-600 transition-colors font-medium">
              Contact
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
