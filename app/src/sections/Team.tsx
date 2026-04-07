import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const teamMembers = [
  {
    name: 'Marcus Chen',
    role: 'Executive Chef',
    bio: '25 years of Michelin-starred expertise',
    image: '/images/chef-marcus.jpg',
  },
  {
    name: 'Isabella Romano',
    role: 'Pastry Chef',
    bio: 'Award-winning dessert specialist',
    image: '/images/chef-isabella.jpg',
  },
  {
    name: 'David Park',
    role: 'Sous Chef',
    bio: 'Master of modern European cuisine',
    image: '/images/chef-david.jpg',
  },
];

function TeamCard({ member }: { member: typeof teamMembers[0] }) {
  return (
    <StaggerItem>
      <motion.div
        whileHover="hover"
        initial="initial"
        className="group relative bg-white overflow-hidden"
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
            variants={{
              initial: { scale: 1 },
              hover: { scale: 1.05 },
            }}
            transition={{ duration: 0.4 }}
          />
          
          {/* Overlay on Hover */}
          <motion.div
            variants={{
              initial: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-restaurant-dark-green/80 flex items-center justify-center"
          >
            <div className="flex space-x-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="text-white hover:text-restaurant-orange transition-colors"
              >
                <Instagram size={24} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="text-white hover:text-restaurant-orange transition-colors"
              >
                <Linkedin size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6 text-center border border-t-0 border-restaurant-grey">
          <motion.h3
            variants={{
              initial: { color: '#000000' },
              hover: { color: '#ffc465' },
            }}
            transition={{ duration: 0.4 }}
            className="font-cormorant text-2xl mb-1"
          >
            {member.name}
          </motion.h3>
          <p className="font-montserrat text-xs uppercase tracking-widest text-restaurant-light-green mb-2">
            {member.role}
          </p>
          <p className="font-montserrat text-sm text-gray-600 font-light">
            {member.bio}
          </p>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

export function Team() {
  return (
    <section id="team" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <ScrollReveal animation="fadeInUp" className="text-center mb-16">
          <h6 className="text-restaurant-light-green mb-4">THE ARTISTS</h6>
          <h2 className="font-cormorant text-4xl md:text-5xl text-restaurant-black mb-4">
            Meet Our Culinary Artists
          </h2>
          <p className="font-montserrat text-gray-600 font-light max-w-2xl mx-auto">
            Behind every extraordinary dish is a team of passionate craftsmen dedicated to 
            the art of gastronomy
          </p>
        </ScrollReveal>

        {/* Team Grid */}
        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
          staggerDelay={0.15}
        >
          {teamMembers.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </StaggerContainer>

        {/* CTA */}
        <ScrollReveal animation="fadeInUp" delay={0.5} className="text-center mt-12">
          <Link to="/menu">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-restaurant-orange text-restaurant-black px-8 py-3 text-xs uppercase tracking-widest font-montserrat font-medium hover:bg-restaurant-light-green hover:text-white transition-all duration-400"
            >
              Explore Our Menu
            </motion.button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
