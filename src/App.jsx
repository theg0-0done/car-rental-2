import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { BrandLogos } from './components/sections/BrandLogos';
import { About } from './components/sections/About';
import { HowItWorks } from './components/sections/HowItWorks';
import { Fleet } from './components/sections/Fleet';
import { Services } from './components/sections/Services';
import { Stats } from './components/sections/Stats';
import { Testimonials } from './components/sections/Testimonials';
import { TopDeals } from './components/sections/TopDeals';
import { Booking } from './components/sections/Booking';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <BrandLogos />
        <About />
        <HowItWorks />
        <Fleet />
        <Services />
        <Stats />
        <Testimonials />
        <TopDeals />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
