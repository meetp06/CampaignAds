import React, { useState } from 'react';
import TopBanner from './components/TopBanner';
import Nav from './components/Nav';
import Hero from './components/Hero';
import CityMarquee from './components/CityMarquee';
import Services from './components/Services';
import Industries from './components/Industries';
import LocationFinder from './components/LocationFinder';
import Coverage from './components/Coverage';
import Process from './components/Process';
import Why from './components/Why';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import LeadMagnet from './components/LeadMagnet';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CalendlyModal from './components/shared/CalendlyModal';

export default function App() {
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  return (
    <div className="font-sans bg-white min-h-screen relative">
      <TopBanner />
      <Nav />
      <Hero onOpenCalendly={() => setCalendlyOpen(true)} />
      <CityMarquee />
      <Services />
      <Industries />
      <LocationFinder />
      <Coverage />
      <Process />
      <Why />
      <CaseStudies />
      <Testimonials />
      <LeadMagnet />
      <Contact onOpenCalendly={() => setCalendlyOpen(true)} />
      <Footer />
      <WhatsAppButton />
      <CalendlyModal isOpen={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
    </div>
  );
}
