import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Parallax effect for background
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section
      id="about"
      ref={ref}
      className="relative section-padding bg-restaurant-dark-green overflow-hidden"
    >
      {/* Background Pattern with Parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 opacity-10"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('/images/hero-restaurant.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </motion.div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <ScrollReveal animation="slideInRight">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/chef-cooking.jpg"
                  alt="Chef cooking in professional kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-restaurant-orange" />
            </div>
          </ScrollReveal>

          {/* Content Column */}
          <div className="text-white">
            <ScrollReveal animation="fadeInUp" delay={0.2}>
              <h6 className="text-restaurant-orange mb-4">OUR STORY</h6>
              <h2 className="font-cormorant text-4xl md:text-5xl mb-6">
                A Legacy of Culinary Excellence
              </h2>
            </ScrollReveal>

            <ScrollReveal animation="fadeInUp" delay={0.3}>
              <p className="font-montserrat text-white/80 font-light mb-6 leading-relaxed">
                Founded in 1987, Savour has been a beacon of gastronomic innovation for over 
                three decades. Our Executive Chef, Marcus Chen, brings his Michelin-starred 
                expertise to every dish, sourcing only the finest seasonal ingredients from 
                local artisans and global purveyors.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fadeInUp" delay={0.4}>
              <p className="font-montserrat text-white/80 font-light mb-8 leading-relaxed">
                Each plate that leaves our kitchen tells a story of passion, precision, and 
                an unwavering commitment to excellence. We believe that dining is not merely 
                about sustenance—it is an art form that engages all the senses.
              </p>
            </ScrollReveal>

            {/* Quote */}
            <ScrollReveal animation="fadeInUp" delay={0.5}>
              <div className="relative pl-6 border-l-2 border-restaurant-orange">
                <Quote className="absolute -left-3 -top-2 text-restaurant-orange w-6 h-6 bg-restaurant-dark-green" />
                <blockquote className="font-cormorant text-xl italic text-white/90 mb-3">
                  "Cooking is not just about ingredients; it's about creating memories 
                  that linger long after the last bite."
                </blockquote>
                <cite className="font-montserrat text-sm text-restaurant-orange not-italic">
                  — Chef Marcus Chen
                </cite>
              </div>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal animation="fadeInUp" delay={0.6}>
              <Link to="/private-dining">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-block mt-8 border border-white text-white px-8 py-3 text-xs uppercase tracking-widest font-montserrat font-medium hover:bg-white hover:text-restaurant-dark-green transition-all duration-400"
                >
                  Explore Private Dining
                </motion.button>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
