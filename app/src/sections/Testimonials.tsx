import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "An unforgettable evening of culinary artistry. Every course was a masterpiece, and the service was impeccable. Savour has set a new standard for fine dining.",
    author: "Sarah Mitchell",
    title: "Food Critic, The Culinary Review",
  },
  {
    quote: "We celebrated our anniversary here, and it was magical. The attention to detail, the flavors, the ambiance—everything was perfect.",
    author: "James & Emily Thompson",
    title: "Distinguished Guests",
  },
  {
    quote: "Chef Marcus is a true artist. His tasting menu took us on a journey we'll never forget. Already planning our next visit.",
    author: "Michael Chen",
    title: "Michelin Guide Inspector",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <ScrollReveal animation="fadeInUp" className="text-center mb-12">
          <h6 className="text-restaurant-light-green mb-4">TESTIMONIALS</h6>
          <h2 className="font-cormorant text-4xl md:text-5xl text-restaurant-black">
            Guest Experiences
          </h2>
        </ScrollReveal>

        <ScrollReveal animation="fadeInUp" delay={0.2}>
          <div className="max-w-4xl mx-auto relative">
            {/* Quote Icon */}
            <Quote className="absolute -top-4 left-0 md:left-8 text-restaurant-orange/30 w-16 h-16" />

            {/* Testimonial Content */}
            <div className="relative min-h-[250px] flex items-center justify-center px-4 md:px-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease: [0.165, 0.84, 0.44, 1] }}
                  className="text-center"
                >
                  <blockquote className="font-cormorant text-2xl md:text-3xl lg:text-4xl italic text-restaurant-black leading-relaxed mb-8">
                    "{testimonials[currentIndex].quote}"
                  </blockquote>
                  <div>
                    <p className="font-cormorant text-xl text-restaurant-black font-medium">
                      {testimonials[currentIndex].author}
                    </p>
                    <p className="font-montserrat text-sm text-restaurant-light-green uppercase tracking-widest">
                      {testimonials[currentIndex].title}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center space-x-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-400 ${
                    index === currentIndex
                      ? 'bg-restaurant-orange w-8'
                      : 'bg-restaurant-grey hover:bg-restaurant-light-green'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
