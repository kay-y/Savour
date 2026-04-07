import { Navigation } from '../components/Navigation';
import { Hero } from '../sections/Hero';
import { MenuPreview } from '../sections/MenuPreview';
import { About } from '../sections/About';
import { Team } from '../sections/Team';
import { Reservations } from '../sections/Reservations';
import { Testimonials } from '../sections/Testimonials';
import { Footer } from '../sections/Footer';

export function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Navigation />
      <main>
        <Hero />
        <MenuPreview />
        <About />
        <Team />
        <Reservations />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
