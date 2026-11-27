import { useState } from 'react';
import { BookingAndLocationSection } from './components/BookingAndLocationSection';
import { CareProcessSection } from './components/CareProcessSection';
import { CredentialsBanner } from './components/CredentialsBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ModalitiesSection } from './components/ModalitiesSection';
import { RehabPillarsSection } from './components/RehabPillarsSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export function App() {
  const [selectedService, setSelectedService] = useState('General Physiotherapy Assessment');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const target = document.getElementById('book-appointment');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <RehabPillarsSection onSelectService={handleSelectService} />
        <CareProcessSection />
        <ModalitiesSection />
        <CredentialsBanner />
        <TestimonialsSection />
        <BookingAndLocationSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
