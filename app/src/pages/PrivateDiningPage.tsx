import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { Navigation } from '../components/Navigation';
import { Footer } from '../sections/Footer';
import { ChevronRight, Users, Wine, Utensils, Music, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const privateRooms = [
  {
    name: 'The Chef\'s Table',
    capacity: '8-12 Guests',
    description: 'An intimate dining experience at our exclusive chef\'s table, where you can witness the culinary artistry up close. Perfect for special celebrations and corporate dinners.',
    features: ['Kitchen View', 'Personal Chef Service', 'Custom Menu'],
    image: '/images/chef-cooking.jpg',
  },
  {
    name: 'The Wine Cellar',
    capacity: '16-24 Guests',
    description: 'Dine surrounded by our extensive wine collection in this atmospheric underground space. Temperature-controlled and elegantly appointed for memorable gatherings.',
    features: ['Wine Pairing Experience', 'Climate Controlled', 'Private Entrance'],
    image: '/images/hero-restaurant.jpg',
  },
  {
    name: 'The Garden Room',
    capacity: '30-50 Guests',
    description: 'A bright, airy space with floor-to-ceiling windows overlooking our private garden. Ideal for weddings, receptions, and larger celebrations.',
    features: ['Garden Views', 'Natural Light', 'Dance Floor'],
    image: '/images/truffle-risotto.jpg',
  },
];

const eventTypes = [
  { icon: Utensils, name: 'Corporate Dinners', description: 'Impress clients and celebrate milestones' },
  { icon: Users, name: 'Weddings', description: 'Begin your forever in elegant surroundings' },
  { icon: Wine, name: 'Wine Tastings', description: 'Curated experiences with our sommelier' },
  { icon: Music, name: 'Celebrations', description: 'Birthdays, anniversaries, and special occasions' },
  { icon: Camera, name: 'Photo Shoots', description: 'Professional culinary photography sessions' },
];

const packages = [
  {
    name: 'Essential',
    price: '$150',
    per: 'per person',
    features: [
      '3-Course Tasting Menu',
      'Welcome Champagne',
      'Coffee & Petits Fours',
      'Private Service Staff',
    ],
  },
  {
    name: 'Premium',
    price: '$250',
    per: 'per person',
    features: [
      '5-Course Tasting Menu',
      'Premium Wine Pairing',
      'Welcome Champagne',
      'Custom Menu Consultation',
      'Dedicated Event Manager',
    ],
    highlighted: true,
  },
  {
    name: 'Bespoke',
    price: 'Custom',
    per: 'quote',
    features: [
      'Fully Customized Experience',
      'Michelin-Starred Chef Menu',
      'Rare Wine Selection',
      'Exclusive Venue Access',
      'Personal Sommelier',
    ],
  },
];

export function PrivateDiningPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-restaurant-dark-green">
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('/images/hero-restaurant.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-restaurant-dark-green/90" />
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">
          <ScrollReveal animation="fadeInUp">
            <h6 className="text-restaurant-orange mb-4">EXCLUSIVE EXPERIENCES</h6>
            <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl mb-4">
              Private Dining
            </h1>
            <p className="font-montserrat text-white/70 font-light max-w-2xl">
              Create unforgettable memories in our exclusive private spaces, 
              where exceptional cuisine meets impeccable service
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-restaurant-grey py-4">
        <div className="container-custom">
          <div className="flex items-center text-sm font-montserrat">
            <Link to="/" className="text-restaurant-light-green hover:text-restaurant-orange transition-colors">
              Home
            </Link>
            <ChevronRight size={16} className="mx-2 text-gray-400" />
            <span className="text-gray-600">Private Dining</span>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl text-center">
          <ScrollReveal animation="fadeInUp">
            <h2 className="font-cormorant text-4xl md:text-5xl text-restaurant-black mb-6">
              Elevate Your Occasion
            </h2>
            <p className="font-montserrat text-gray-600 font-light text-lg leading-relaxed">
              Whether you're hosting an intimate dinner for eight or a grand celebration for fifty, 
              our private dining spaces offer the perfect backdrop for your special occasion. 
              Our dedicated events team will work with you to create a bespoke experience 
              tailored to your vision, from custom menus to personalized décor.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Private Rooms */}
      <section className="section-padding bg-restaurant-grey">
        <div className="container-custom">
          <ScrollReveal animation="fadeInUp" className="text-center mb-16">
            <h6 className="text-restaurant-light-green mb-4">OUR SPACES</h6>
            <h2 className="font-cormorant text-4xl md:text-5xl text-restaurant-black">
              Exclusive Private Rooms
            </h2>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.15} className="space-y-16">
            {privateRooms.map((room, index) => (
              <StaggerItem key={room.name}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white overflow-hidden ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`aspect-[16/10] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className={`p-8 lg:p-12 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <span className="font-montserrat text-xs uppercase tracking-widest text-restaurant-light-green">
                      {room.capacity}
                    </span>
                    <h3 className="font-cormorant text-3xl text-restaurant-black mt-2 mb-4">
                      {room.name}
                    </h3>
                    <p className="font-montserrat text-gray-600 font-light mb-6 leading-relaxed">
                      {room.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {room.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-4 py-2 bg-restaurant-grey text-restaurant-black text-xs uppercase tracking-wider font-montserrat"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Event Types */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal animation="fadeInUp" className="text-center mb-16">
            <h6 className="text-restaurant-light-green mb-4">PERFECT FOR</h6>
            <h2 className="font-cormorant text-4xl md:text-5xl text-restaurant-black">
              Every Occasion
            </h2>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventTypes.map((event) => (
              <StaggerItem key={event.name}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="p-8 border border-restaurant-grey text-center group hover:border-restaurant-orange transition-colors duration-400"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-restaurant-dark-green flex items-center justify-center group-hover:bg-restaurant-orange transition-colors duration-400">
                    <event.icon className="text-white" size={28} />
                  </div>
                  <h3 className="font-cormorant text-xl text-restaurant-black mb-2">
                    {event.name}
                  </h3>
                  <p className="font-montserrat text-sm text-gray-600 font-light">
                    {event.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding bg-restaurant-dark-green text-white">
        <div className="container-custom">
          <ScrollReveal animation="fadeInUp" className="text-center mb-16">
            <h6 className="text-restaurant-orange mb-4">PACKAGES</h6>
            <h2 className="font-cormorant text-4xl md:text-5xl">
              Curated Experiences
            </h2>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg) => (
              <StaggerItem key={pkg.name}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className={`p-8 text-center ${
                    pkg.highlighted
                      ? 'bg-restaurant-orange text-restaurant-black'
                      : 'bg-white/10 text-white'
                  }`}
                >
                  <h3 className="font-cormorant text-2xl mb-2">{pkg.name}</h3>
                  <div className="mb-6">
                    <span className="font-cormorant text-4xl">{pkg.price}</span>
                    <span className={`font-montserrat text-sm ${pkg.highlighted ? 'text-restaurant-black/70' : 'text-white/70'}`}>
                      {' '}{pkg.per}
                    </span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className={`font-montserrat text-sm ${
                          pkg.highlighted ? 'text-restaurant-black/80' : 'text-white/80'
                        }`}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/booking">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-3 text-xs uppercase tracking-widest font-montserrat font-medium transition-all duration-400 ${
                        pkg.highlighted
                          ? 'bg-restaurant-black text-white hover:bg-restaurant-dark-green'
                          : 'bg-white text-restaurant-black hover:bg-restaurant-orange'
                      }`}
                    >
                      Inquire Now
                    </motion.button>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <ScrollReveal animation="fadeInUp">
            <h2 className="font-cormorant text-4xl md:text-5xl text-restaurant-black mb-6">
              Begin Planning Your Event
            </h2>
            <p className="font-montserrat text-gray-600 font-light max-w-2xl mx-auto mb-8">
              Our dedicated events team is ready to help you create an unforgettable experience. 
              Contact us to discuss your vision and receive a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-restaurant-orange text-restaurant-black px-8 py-3 text-xs uppercase tracking-widest font-montserrat font-medium hover:bg-restaurant-light-green hover:text-white transition-all duration-400"
                >
                  Request a Quote
                </motion.button>
              </Link>
              <a href="tel:+12125557890">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="border border-restaurant-black text-restaurant-black px-8 py-3 text-xs uppercase tracking-widest font-montserrat font-medium hover:bg-restaurant-black hover:text-white transition-all duration-400"
                >
                  Call Us
                </motion.button>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
