import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { Navigation } from '../components/Navigation';
import { Footer } from '../sections/Footer';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const menuCategories = [
  {
    name: 'Appetizers',
    items: [
      { name: 'Truffle Risotto', description: 'Arborio rice, black truffle, parmesan crisp', price: '$42' },
      { name: 'Pan-Seared Scallops', description: 'Cauliflower purée, caviar, lemon butter', price: '$38' },
      { name: 'Foie Gras Terrine', description: 'Brioche toast, fig compote, aged balsamic', price: '$34' },
      { name: 'Burrata Salad', description: 'Heirloom tomatoes, basil oil, toasted pine nuts', price: '$26' },
      { name: 'Tuna Tartare', description: 'Avocado mousse, sesame crisp, yuzu dressing', price: '$32' },
    ],
  },
  {
    name: 'Main Courses',
    items: [
      { name: 'Wagyu Beef Tenderloin', description: 'A5 grade, truffle mash, red wine reduction', price: '$68' },
      { name: 'Lobster Thermidor', description: 'Maine lobster, gruyère, cognac cream', price: '$56' },
      { name: 'Duck Confit', description: 'Cherry gastrique, wild rice, baby greens', price: '$44' },
      { name: 'Lamb Rack', description: 'Herb crust, ratatouille, rosemary jus', price: '$52' },
      { name: 'Sea Bass', description: 'Champagne beurre blanc, asparagus, fingerling potatoes', price: '$48' },
      { name: 'Veal Chop', description: 'Morel mushroom cream, sautéed spinach, pomme purée', price: '$58' },
    ],
  },
  {
    name: 'Desserts',
    items: [
      { name: 'Chocolate Soufflé', description: 'Valrhona dark chocolate, vanilla bean ice cream', price: '$18' },
      { name: 'Crème Brûlée', description: 'Madagascar vanilla, caramelized sugar, fresh berries', price: '$16' },
      { name: 'Tiramisu', description: 'Mascarpone cream, espresso-soaked ladyfingers, cocoa', price: '$15' },
      { name: 'Lemon Tart', description: 'Meyer lemon curd, Italian meringue, raspberry coulis', price: '$14' },
      { name: 'Cheese Selection', description: 'Artisanal cheeses, honeycomb, dried fruits, crackers', price: '$22' },
    ],
  },
  {
    name: 'Beverages',
    items: [
      { name: 'Signature Cocktails', description: 'Ask your server for our seasonal selection', price: '$18-24' },
      { name: 'Wine by the Glass', description: 'Curated selection from our cellar', price: '$16-32' },
      { name: 'Champagne', description: 'Dom Pérignon, Krug, or Veuve Clicquot', price: '$28-45' },
      { name: 'Espresso Bar', description: 'Single origin coffees and specialty drinks', price: '$6-12' },
      { name: 'Tea Selection', description: 'Premium loose-leaf teas from around the world', price: '$8' },
    ],
  },
];

function MenuCategory({ category }: { category: typeof menuCategories[0] }) {
  return (
    <StaggerItem>
      <div className="mb-16">
        <h3 className="font-cormorant text-3xl text-restaurant-black mb-8 pb-4 border-b border-restaurant-grey">
          {category.name}
        </h3>
        <div className="space-y-6">
          {category.items.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ x: 10 }}
              transition={{ duration: 0.3 }}
              className="flex justify-between items-start group cursor-pointer"
            >
              <div className="flex-1">
                <h4 className="font-cormorant text-xl text-restaurant-black group-hover:text-restaurant-orange transition-colors duration-300">
                  {item.name}
                </h4>
                <p className="font-montserrat text-sm text-gray-500 font-light mt-1">
                  {item.description}
                </p>
              </div>
              <span className="font-montserrat text-lg text-restaurant-light-green ml-8">
                {item.price}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </StaggerItem>
  );
}

export function MenuPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-restaurant-dark-green">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('/images/hero-restaurant.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-restaurant-dark-green/90" />
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">
          <ScrollReveal animation="fadeInUp">
            <h6 className="text-restaurant-orange mb-4">CULINARY EXCELLENCE</h6>
            <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl mb-4">
              Our Menu
            </h1>
            <p className="font-montserrat text-white/70 font-light max-w-xl">
              A celebration of flavors crafted with passion and precision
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
            <span className="text-gray-600">Menu</span>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <StaggerContainer staggerDelay={0.15}>
            {menuCategories.map((category) => (
              <MenuCategory key={category.name} category={category} />
            ))}
          </StaggerContainer>

          {/* Dietary Information */}
          <ScrollReveal animation="fadeInUp" delay={0.3}>
            <div className="mt-12 pt-8 border-t border-restaurant-grey">
              <p className="font-montserrat text-sm text-gray-500 text-center">
                Please inform your server of any allergies or dietary restrictions. 
                Vegetarian and vegan options available upon request. 
                All prices are subject to change.
              </p>
            </div>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal animation="fadeInUp" delay={0.4}>
            <div className="mt-12 text-center">
              <p className="font-cormorant text-xl text-restaurant-black mb-6">
                Ready to experience our cuisine?
              </p>
              <Link to="/booking">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-restaurant-orange text-restaurant-black px-8 py-3 text-xs uppercase tracking-widest font-montserrat font-medium hover:bg-restaurant-light-green hover:text-white transition-all duration-400"
                >
                  Make a Reservation
                </motion.button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
