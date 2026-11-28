import { useState } from 'react';
import { BookingAndLocationSection } from './components/BookingAndLocationSection';
import { CareAndModalitiesSection } from './components/CareAndModalitiesSection';
import { FeatureSplitSection } from './components/FeatureSplitSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InsuranceSection } from './components/InsuranceSection';
import { PeopleSection } from './components/PeopleSection';
import { RehabPillarsSection } from './components/RehabPillarsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustStrip } from './components/TrustStrip';
import { VisitCtaSection } from './components/VisitCtaSection';
import { VisitFaqSection } from './components/VisitFaqSection';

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
        <TrustStrip />
        <RehabPillarsSection onSelectService={handleSelectService} />
        <FeatureSplitSection />
        <PeopleSection />
        <CareAndModalitiesSection />
        <InsuranceSection />
        <TestimonialsSection />
        <VisitFaqSection />
        <VisitCtaSection />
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
