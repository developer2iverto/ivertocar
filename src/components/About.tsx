import { Award, Users, MapPin, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, label: 'Years in Business', value: '25+' },
    { icon: Users, label: 'Happy Customers', value: '10,000+' },
    { icon: MapPin, label: 'Locations', value: '15' },
    { icon: Clock, label: 'Expert Staff', value: '200+' }
  ];

  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-red-600">Elite Motors</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            For over two decades, we've been connecting discerning customers with the world's finest automobiles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/1213294/pexels-photo-1213294.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Showroom"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Elite Motors was founded with a simple vision: to provide car enthusiasts with access to the most exceptional vehicles on the market. What started as a small showroom has grown into a network of premium dealerships across the country.
            </p>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Our commitment to excellence extends beyond our inventory. We pride ourselves on delivering a personalized, luxury experience from the moment you step into our showroom to long after you drive away in your dream car.
            </p>
            <p className="text-gray-300 leading-relaxed">
              With a team of passionate automotive experts and partnerships with the world's leading manufacturers, we ensure that every vehicle meets our exacting standards of quality and performance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-xl text-center transform hover:scale-105 transition-transform duration-300"
            >
              <stat.icon className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
