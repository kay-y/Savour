import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const quickLinks = [
  { name: 'Menu', href: '/menu' },
  { name: 'Reservations', href: '/booking' },
  { name: 'Private Dining', href: '/private-dining' },
  { name: 'Gift Cards', href: '#' },
  { name: 'Careers', href: '#' },
];

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${email}`);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-restaurant-dark-green text-white">
      {/* Main Footer */}
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <ScrollReveal animation="fadeInUp">
            <div>
              <Link to="/" className="font-cormorant text-3xl text-white">
                SAVOUR
              </Link>
              <p className="font-montserrat text-sm text-white/70 font-light mb-6 leading-relaxed mt-4">
                Where Culinary Art Meets Timeless Elegance. Experience fine dining 
                crafted with passion, served with perfection.
              </p>
              {/* Social Links */}
              <div className="flex space-x-4">
                {[Instagram, Facebook, Twitter].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1, opacity: 1 }}
                    className="w-10 h-10 border border-white/30 flex items-center justify-center opacity-70 hover:border-restaurant-orange hover:text-restaurant-orange transition-all duration-200"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal animation="fadeInUp" delay={0.1}>
            <div>
              <h6 className="text-restaurant-orange mb-6">Quick Links</h6>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="font-montserrat text-sm text-white/70 hover:text-restaurant-orange transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal animation="fadeInUp" delay={0.2}>
            <div>
              <h6 className="text-restaurant-orange mb-6">Contact</h6>
              <div className="space-y-4 font-montserrat text-sm text-white/70 font-light">
                <p>123 Gourmet Avenue<br />Culinary District, NY 10001</p>
                <p>+1 (212) 555-7890</p>
                <p>reservations@savour.com</p>
                <p className="text-white/50">Tuesday - Sunday<br />6:00 PM - 11:00 PM</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Newsletter */}
          <ScrollReveal animation="fadeInUp" delay={0.3}>
            <div>
              <h6 className="text-restaurant-orange mb-6">Join Our Inner Circle</h6>
              <p className="font-montserrat text-sm text-white/70 font-light mb-4">
                Exclusive events, seasonal menus, and culinary insights delivered to your inbox.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 bg-white/10 border-0 rounded-none text-white placeholder:text-white/50 focus:ring-2 focus:ring-restaurant-orange"
                />
                <Button
                  type="submit"
                  className="w-full h-12 bg-restaurant-orange text-restaurant-black hover:bg-white rounded-none text-xs uppercase tracking-widest font-montserrat font-medium transition-all duration-400"
                >
                  Subscribe
                </Button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-montserrat text-xs text-white/50">
              © 2024 Savour Restaurant. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="font-montserrat text-xs text-white/50 hover:text-restaurant-orange transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="font-montserrat text-xs text-white/50 hover:text-restaurant-orange transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
