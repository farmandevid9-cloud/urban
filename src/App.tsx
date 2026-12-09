import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BridalSection } from './components/BridalSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#141416] overflow-x-clip">
        <Navbar onBookClick={scrollToBooking} />

        <main className="flex-1">
          <HeroSection onBookClick={scrollToBooking} />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <BridalSection />
          <GallerySection />
          <ReviewsSection />
          <BookingSection preselectedService={selectedService} />
        </main>

        <ContactSection />
        <FloatingActions onBookClick={scrollToBooking} />
      </div>
    </MotionConfig>
  );
}
