'use client';

import { useState } from 'react';
import { Playfair_Display } from 'next/font/google';
import PRPTherapyHero from '../components/services-landing/PRPTherapyHero';
import PRPTreatmentApplications from '../components/services-landing/PRPTreatmentApplications';
import PRPTreatmentCards from '../components/services-landing/PRPTreatmentCards';
import PRPTreatmentProcess from '../components/services-landing/PRPTreatmentProcess';
import PRPFAQSection from '../components/services-landing/PRPFAQSection';
import FooterSection from '../components/testing-landing/FooterSection';
import BookingSidePanel from '../components/BookingSidePanel';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair'
});

export default function PRPTherapyPage() {
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleBookingClick = (treatmentCode: string) => {
    setSelectedTreatment(treatmentCode);
    setIsBookingOpen(true);
  };

  return (
    <div className={`min-h-screen bg-white ${playfair.variable}`}>
      <style jsx global>{`
        :root {
          --font-playfair: ${playfair.style.fontFamily};
        }
      `}</style>

      {/* Hero Section */}
      <PRPTherapyHero onBookingClick={() => handleBookingClick('free-consultation')} />

      {/* Treatment Applications Section */}
      <PRPTreatmentApplications />

      {/* Treatment Cards Section */}
      <PRPTreatmentCards onBookingClick={handleBookingClick} />

      {/* Treatment Process Section */}
      <PRPTreatmentProcess />

      {/* FAQ Section */}
      <PRPFAQSection />

      {/* Footer */}
      <FooterSection />

      {/* Booking Side Panel */}
      <BookingSidePanel
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setSelectedTreatment(null);
        }}
        service={selectedTreatment}
      />
    </div>
  );
}
