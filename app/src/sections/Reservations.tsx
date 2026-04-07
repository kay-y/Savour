import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function Reservations() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '',
    requests: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your reservation request! We will contact you shortly to confirm.');
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Address',
      value: '123 Gourmet Avenue, Culinary District, NY 10001',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (212) 555-7890',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'reservations@savour.com',
    },
    {
      icon: Clock,
      label: 'Hours',
      value: 'Tuesday - Sunday: 6:00 PM - 11:00 PM',
    },
  ];

  return (
    <section id="reservations" className="section-padding bg-restaurant-grey">
      <div className="container-custom">
        {/* Section Header */}
        <ScrollReveal animation="fadeInUp" className="mb-12 text-center  pt">
          <h6 className="mb-4 text-restaurant-light-green">RESERVATIONS</h6>
          <h2 className="mb-4 text-4xl font-cormorant md:text-5xl text-restaurant-black">
            Reserve Your Experience
          </h2>
          <p className="max-w-2xl mx-auto font-light text-gray-600 font-montserrat">
            For a more comprehensive booking experience, visit our dedicated booking page
          </p>
        </ScrollReveal>

        {/* Quick Booking CTA */}
        <ScrollReveal animation="fadeInUp" delay={0.1} className="mb-12 text-center">
          <Link to="/booking">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 text-xs font-medium tracking-widest uppercase transition-all bg-restaurant-orange text-restaurant-black font-montserrat hover:bg-restaurant-light-green hover:text-white duration-400"
            >
              Go to Full Booking Page
              <ArrowRight size={16} />
            </motion.button>
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Form Column */}
          <ScrollReveal animation="slideInBottom" className="lg:col-span-3">
            <div className="p-8 bg-white md:p-12">
              <h3 className="mb-2 text-2xl font-cormorant text-restaurant-black">
                Quick Reservation
              </h3>
              <p className="mb-8 text-sm font-light text-gray-600 font-montserrat">
                Or use the simplified form below
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs tracking-widest uppercase font-montserrat">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs tracking-widest uppercase font-montserrat">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs tracking-widest uppercase font-montserrat">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                    />
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-xs tracking-widest uppercase font-montserrat">
                      Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                    />
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-xs tracking-widest uppercase font-montserrat">
                      Time
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(value) => setFormData({ ...formData, time: value })}
                    >
                      <SelectTrigger className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6:00 PM">6:00 PM</SelectItem>
                        <SelectItem value="7:00 PM">7:00 PM</SelectItem>
                        <SelectItem value="8:00 PM">8:00 PM</SelectItem>
                        <SelectItem value="9:00 PM">9:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Party Size */}
                  <div className="space-y-2">
                    <Label htmlFor="partySize" className="text-xs tracking-widest uppercase font-montserrat">
                      Party Size
                    </Label>
                    <Select
                      value={formData.partySize}
                      onValueChange={(value) => setFormData({ ...formData, partySize: value })}
                    >
                      <SelectTrigger className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green">
                        <SelectValue placeholder="Number of guests" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2">2 guests</SelectItem>
                        <SelectItem value="4">4 guests</SelectItem>
                        <SelectItem value="6">6 guests</SelectItem>
                        <SelectItem value="8+">8+ guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <Label htmlFor="requests" className="text-xs tracking-widest uppercase font-montserrat">
                    Special Requests
                  </Label>
                  <Textarea
                    id="requests"
                    placeholder="Any dietary restrictions, special occasions, or requests..."
                    value={formData.requests}
                    onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                    className="min-h-[100px] bg-restaurant-grey border-0 rounded-none focus:ring-2 focus:ring-restaurant-light-green resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <Button
                    type="submit"
                    className="w-full text-xs font-medium tracking-widest text-white uppercase transition-all rounded-none h-14 bg-restaurant-dark-green hover:bg-restaurant-light-green font-montserrat duration-400"
                  >
                    Submit Quick Request
                  </Button>
                </motion.div>
              </form>
            </div>
          </ScrollReveal>

          {/* Info Column */}
          <ScrollReveal animation="slideInRight" delay={0.2} className="lg:col-span-2">
            <div className="flex flex-col justify-center h-full">
              <h6 className="mb-4 text-restaurant-light-green">CONTACT US</h6>
              <h3 className="mb-8 text-2xl font-cormorant md:text-3xl text-restaurant-black">
                Visit Savour
              </h3>

              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start space-x-4">
                    <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 bg-restaurant-dark-green">
                      <item.icon className="text-restaurant-orange" size={18} />
                    </div>
                    <div>
                      <p className="mb-1 text-xs tracking-widest uppercase font-montserrat text-restaurant-light-green">
                        {item.label}
                      </p>
                      <p className="text-sm font-light font-montserrat text-restaurant-black">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Private Dining CTA */}
              <div className="p-6 mt-8 text-white bg-restaurant-dark-green">
                <h4 className="mb-2 text-xl font-cormorant">Private Events?</h4>
                <p className="mb-4 text-sm font-montserrat text-white/70">
                  Host your special occasion in our exclusive private dining spaces.
                </p>
                <Link to="/private-dining">
                  <span className="text-sm transition-colors text-restaurant-orange hover:text-white font-montserrat">
                    Learn More →
                  </span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
