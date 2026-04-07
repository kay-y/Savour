import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Parallax scale effect: 1.0 to 1.1 as user scrolls
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToMenu = () => {
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-restaurant.jpg"
          alt="Elegant restaurant interior"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4"
      >
        {/* Restaurant Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.7,
            ease: [0.165, 0.84, 0.44, 1],
          }}
          className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-wider mb-4"
        >
          SAVOUR
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.7,
            delay: 0.33,
            ease: [0.165, 0.84, 0.44, 1],
          }}
          className="font-cormorant text-xl sm:text-2xl md:text-3xl font-light italic text-restaurant-orange mb-6"
        >
          Where Culinary Art Meets Timeless Elegance
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.7,
            delay: 0.5,
            ease: [0.165, 0.84, 0.44, 1],
          }}
          className="font-montserrat text-sm sm:text-base font-light tracking-wide max-w-xl mb-10"
        >
          Experience fine dining crafted with passion, served with perfection
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.7,
            delay: 0.66,
            ease: [0.165, 0.84, 0.44, 1],
          }}
        >
          <Link to="/booking">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-restaurant-orange text-restaurant-black px-8 py-3 text-xs uppercase tracking-widest font-montserrat font-medium hover:bg-restaurant-light-green hover:text-white transition-all duration-400"
            >
              Reserve Your Table
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="text-white/70 cursor-pointer"
          onClick={scrollToMenu}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}
