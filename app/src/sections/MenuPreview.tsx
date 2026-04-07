import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { Link } from 'react-router-dom';

const menuItems = [
  {
    name: 'Truffle Risotto',
    description: 'Arborio rice, black truffle, parmesan crisp',
    price: '$42',
    image: '/images/truffle-risotto.jpg',
  },
  {
    name: 'Wagyu Beef Tenderloin',
    description: 'A5 grade, truffle mash, red wine reduction',
    price: '$68',
    image: '/images/wagyu-beef.jpg',
  },
  {
    name: 'Pan-Seared Scallops',
    description: 'Cauliflower purée, caviar, lemon butter',
    price: '$38',
    image: '/images/scallops-caviar.jpg',
  },
  {
    name: 'Lobster Thermidor',
    description: 'Maine lobster, gruyère, cognac cream',
    price: '$56',
    image: '/images/lobster-thermidor.jpg',
  },
  {
    name: 'Duck Confit',
    description: 'Cherry gastrique, wild rice, baby greens',
    price: '$44',
    image: '/images/duck-confit.jpg',
  },
  {
    name: 'Chocolate Soufflé',
    description: 'Valrhona dark chocolate, vanilla bean ice cream',
    price: '$18',
    image: '/images/chocolate-souffle.jpg',
  },
];

function MenuCard({ item }: { item: typeof menuItems[0] }) {
  return (
    <StaggerItem>
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.4 }}
        className="group bg-white border border-restaurant-grey overflow-hidden"
      >
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <motion.img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
          {/* Price Badge */}
          <div className="absolute top-4 right-4 bg-restaurant-dark-green text-white px-4 py-2 text-sm font-montserrat font-medium">
            {item.price}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-cormorant text-2xl text-restaurant-black mb-2 group-hover:text-restaurant-orange transition-colors duration-400">
            {item.name}
          </h3>
          <p className="font-montserrat text-sm text-gray-600 font-light">
            {item.description}
          </p>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

export function MenuPreview() {
  return (
    <section id="menu" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <ScrollReveal animation="fadeInUp" className="text-center mb-16">
          <h6 className="text-restaurant-light-green mb-4">CULINARY EXCELLENCE</h6>
          <h2 className="font-cormorant text-4xl md:text-5xl text-restaurant-black mb-4">
            Our Signature Dishes
          </h2>
          <p className="font-montserrat text-gray-600 font-light max-w-2xl mx-auto">
            A curated selection of our most celebrated creations, crafted with the finest ingredients
            and presented with artistic precision
          </p>
        </ScrollReveal>

        {/* Menu Grid */}
        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          staggerDelay={0.1}
        >
          {menuItems.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </StaggerContainer>

        {/* View Full Menu CTA */}
        <ScrollReveal animation="fadeInUp" delay={0.5} className="text-center mt-12">
          <Link to="/menu">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="border border-restaurant-black text-restaurant-black px-8 py-3 text-xs uppercase tracking-widest font-montserrat font-medium hover:bg-restaurant-black hover:text-white transition-all duration-400"
            >
              View Full Menu
            </motion.button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
