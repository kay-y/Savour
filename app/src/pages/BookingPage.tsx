import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';
import { Navigation } from '../components/Navigation';
import { Footer } from '../sections/Footer';
import { ChevronRight, Calendar, Clock, Users, CheckCircle } from 'lucide-react';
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

const timeSlots = [
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', 
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
];

const partySizes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '10+'];

const occasions = [
  'None', 'Birthday', 'Anniversary', 'Date Night', 'Business Dinner', 
  'Family Gathering', 'Celebration', 'Other'
];

export function BookingPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '',
    occasion: '',
    specialRequests: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        
        <section className="pt-32 pb-20 section-padding">
          <div className="max-w-2xl text-center container-custom">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-8 rounded-full bg-restaurant-orange">
                <CheckCircle className="text-restaurant-black" size={40} />
              </div>
              <h1 className="mb-4 text-4xl font-cormorant md:text-5xl text-restaurant-black">
                Reservation Request Received
              </h1>
              <p className="mb-8 font-light text-gray-600 font-montserrat">
                Thank you, {formData.firstName}! We've received your reservation request for{' '}
                {formData.partySize} guests on {formData.date} at {formData.time}. 
                Our team will contact you within 24 hours to confirm your booking.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Link to="/">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3 text-xs font-medium tracking-widest uppercase transition-all bg-restaurant-orange text-restaurant-black font-montserrat hover:bg-restaurant-light-green hover:text-white duration-400"
                  >
                    Return Home
                  </motion.button>
                </Link>
                <Link to="/menu">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3 text-xs font-medium tracking-widest uppercase transition-all border border-restaurant-black text-restaurant-black font-montserrat hover:bg-restaurant-black hover:text-white duration-400"
                  >
                    View Menu
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[45vh] xl:h-[40vh] bg-restaurant-dark-green">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('/images/hero-restaurant.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-restaurant-dark-green/90" />
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
          <ScrollReveal animation="fadeInUp">
            <h6 className="mb-4 pt-[90px] sm:pt-12 text-restaurant-orange">RESERVE YOUR TABLE</h6>
            <h1 className="mb-4 text-5xl font-cormorant md:text-6xl lg:text-7xl">
              Book Your Experience
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="py-4 bg-restaurant-grey">
        <div className="container-custom">
          <div className="flex items-center text-sm font-montserrat">
            <Link to="/" className="transition-colors text-restaurant-light-green hover:text-restaurant-orange">
              Home
            </Link>
            <ChevronRight size={16} className="mx-2 text-gray-400" />
            <span className="text-gray-600">Booking</span>
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <section className="section-padding">
        <div className="max-w-4xl container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <ScrollReveal animation="fadeInUp">
                <div className="p-8 bg-white border border-restaurant-grey md:p-12">
                  <h2 className="mb-2 text-3xl font-cormorant text-restaurant-black">
                    Make a Reservation
                  </h2>
                  <p className="mb-8 font-light text-gray-600 font-montserrat">
                    Complete the form below to request your table
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Row */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-xs tracking-widest uppercase font-montserrat">
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          type="text"
                          placeholder="John"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          required
                          className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-xs tracking-widest uppercase font-montserrat">
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          type="text"
                          placeholder="Doe"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          required
                          className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                        />
                      </div>
                    </div>

                    {/* Contact Row */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs tracking-widest uppercase font-montserrat">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                          className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-xs tracking-widest uppercase font-montserrat">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          required
                          className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                        />
                      </div>
                    </div>

                    {/* Reservation Details */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="date" className="flex items-center gap-2 text-xs tracking-widest uppercase font-montserrat">
                          <Calendar size={14} /> Date *
                        </Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange('date', e.target.value)}
                          required
                          className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="time" className="flex items-center gap-2 text-xs tracking-widest uppercase font-montserrat">
                          <Clock size={14} /> Time *
                        </Label>
                        <Select
                          value={formData.time}
                          onValueChange={(value) => handleInputChange('time', value)}
                          required
                        >
                          <SelectTrigger className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>{time}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="partySize" className="flex items-center gap-2 text-xs tracking-widest uppercase font-montserrat">
                          <Users size={14} /> Guests *
                        </Label>
                        <Select
                          value={formData.partySize}
                          onValueChange={(value) => handleInputChange('partySize', value)}
                          required
                        >
                          <SelectTrigger className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green">
                            <SelectValue placeholder="Party size" />
                          </SelectTrigger>
                          <SelectContent>
                            {partySizes.map((size) => (
                              <SelectItem key={size} value={size}>
                                {size} {size === '1' ? 'guest' : 'guests'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Occasion */}
                    <div className="space-y-2">
                      <Label htmlFor="occasion" className="text-xs tracking-widest uppercase font-montserrat">
                        Special Occasion
                      </Label>
                      <Select
                        value={formData.occasion}
                        onValueChange={(value) => handleInputChange('occasion', value)}
                      >
                        <SelectTrigger className="border-0 rounded-none h-14 bg-restaurant-grey focus:ring-2 focus:ring-restaurant-light-green">
                          <SelectValue placeholder="Select occasion (optional)" />
                        </SelectTrigger>
                        <SelectContent>
                          {occasions.map((occasion) => (
                            <SelectItem key={occasion} value={occasion}>{occasion}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Special Requests */}
                    <div className="space-y-2">
                      <Label htmlFor="requests" className="text-xs tracking-widest uppercase font-montserrat">
                        Special Requests
                      </Label>
                      <Textarea
                        id="requests"
                        placeholder="Dietary restrictions, allergies, seating preferences, or any special requests..."
                        value={formData.specialRequests}
                        onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                        className="min-h-[120px] bg-restaurant-grey border-0 rounded-none focus:ring-2 focus:ring-restaurant-light-green resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <Button
                        type="submit"
                        className="w-full text-xs font-medium tracking-widest uppercase transition-all rounded-none h-14 bg-restaurant-orange text-restaurant-black hover:bg-restaurant-light-green hover:text-white font-montserrat duration-400"
                      >
                        Request Reservation
                      </Button>
                    </motion.div>

                    <p className="text-xs text-center text-gray-500 font-montserrat">
                      * Required fields. You will receive a confirmation within 24 hours.
                    </p>
                  </form>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar Info */}
            <div className="lg:col-span-1">
              <ScrollReveal animation="fadeInUp" delay={0.2}>
                <div className="p-8 text-white bg-restaurant-dark-green">
                  <h3 className="mb-6 text-2xl font-cormorant">Reservation Info</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="mb-2 text-xs tracking-widest uppercase font-montserrat text-restaurant-orange">
                        Opening Hours
                      </h4>
                      <p className="text-sm font-montserrat text-white/80">
                        Tuesday - Sunday<br />
                        Dinner: 5:00 PM - 11:00 PM
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 text-xs tracking-widest uppercase font-montserrat text-restaurant-orange">
                        Contact
                      </h4>
                      <p className="text-sm font-montserrat text-white/80">
                        +1 (212) 555-7890<br />
                        reservations@savour.com
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 text-xs tracking-widest uppercase font-montserrat text-restaurant-orange">
                        Location
                      </h4>
                      <p className="text-sm font-montserrat text-white/80">
                        123 Gourmet Avenue<br />
                        Culinary District, NY 10001
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 text-xs tracking-widest uppercase font-montserrat text-restaurant-orange">
                        Dress Code
                      </h4>
                      <p className="text-sm font-montserrat text-white/80">
                        Smart casual. Jackets recommended for gentlemen.
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/20">
                      <h4 className="mb-2 text-xs tracking-widest uppercase font-montserrat text-restaurant-orange">
                        Large Parties
                      </h4>
                      <p className="mb-4 text-sm font-montserrat text-white/80">
                        For parties of 10 or more, please contact us directly or consider our private dining options.
                      </p>
                      <Link to="/private-dining">
                        <span className="text-sm transition-colors text-restaurant-orange hover:text-white">
                          View Private Dining →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
