import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { GalleryAndReviewsSection } from './components/GalleryAndReviewsSection';
import { HeroSection } from './components/HeroSection';
import { MenuAndCraftSection } from './components/MenuAndCraftSection';
import { Navbar } from './components/Navbar';
import { ReservationModal } from './components/ReservationModal';
import { ScrollSequenceCanvas } from './components/ScrollSequenceCanvas';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import {
  RESTAURANT_NAME,
  SIGNATURE_DISHES,
} from './data/culinaryData';

export default function App() {
  const [activeDishId, setActiveDishId] = useState<string>(SIGNATURE_DISHES[0].id);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationDishId, setReservationDishId] = useState<string | undefined>(
    undefined
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section'),
    );
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    sections.forEach((section) => {
      section.classList.add('scroll-reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const activeDish =
    SIGNATURE_DISHES.find((dish) => dish.id === activeDishId) ??
    SIGNATURE_DISHES[0];

  const handleOpenReservation = (dishId?: string) => {
    setReservationDishId(dishId || activeDish.id);
    setReservationOpen(true);
  };

  return (
    <>
      <ScrollSequenceCanvas />
      <div className="relative min-h-screen bg-transparent text-[#f5efe6] overflow-x-clip">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar onReserveClick={() => handleOpenReservation()} />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection
          activeDish={activeDish}
          onSelectDish={setActiveDishId}
          onReserveClick={handleOpenReservation}
        />

        <SpecialtiesSection
          activeDishId={activeDishId}
          onPreviewDish={setActiveDishId}
        />

        <MenuAndCraftSection onReserveClick={() => handleOpenReservation()} />

        <GalleryAndReviewsSection />

        <ContactSection onReserveClick={() => handleOpenReservation()} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-[#e7dccb]/10 bg-transparent backdrop-blur-sm">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#c7b9a7]">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-medium text-[#f5efe6]">
              {RESTAURANT_NAME}
            </span>
            <span aria-hidden="true">·</span>
            <span>Contemporary European &amp; Modern American Dining</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-[#f8f2e9] transition-colors">
              Home
            </a>
            <a
              href="#specialties"
              className="hover:text-[#f8f2e9] transition-colors"
            >
              Specialties
            </a>
            <a href="#menu" className="hover:text-[#f8f2e9] transition-colors">
              Menu
            </a>
            <a href="#gallery" className="hover:text-[#f8f2e9] transition-colors">
              Gallery
            </a>
            <button
              type="button"
              onClick={() => handleOpenReservation()}
              className="text-[#d9b47a] hover:text-[#f8f2e9] transition-colors cursor-pointer"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Table Reservation Modal */}
      <ReservationModal
        isOpen={reservationOpen}
        initialDishId={reservationDishId}
        onClose={() => setReservationOpen(false)}
      />
      </div>
    </>
  );
}
