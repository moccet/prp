'use client';

import { useState, useEffect, Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { Playfair_Display } from 'next/font/google';
import Sidebar from './testing-landing/Sidebar';
import ShopSidebar from './ShopSidebar';
import TopBar from './TopBar';
import ServiceSearchModal from './ServiceSearchModal';
import BookingSidePanel from './BookingSidePanel';
import { useCart } from '../contexts/CartContext';
import { useBookingParams } from '../hooks/useBookingParams';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair'
});

interface GlobalSidebarWrapperProps {
  children: React.ReactNode;
}

function GlobalSidebarWrapperContent({ children }: GlobalSidebarWrapperProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showCartInSidebar, setShowCartInSidebar] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [isBookingSidePanelOpen, setIsBookingSidePanelOpen] = useState(false);
  const pathname = usePathname();
  const isShopPage = pathname === '/shop';
  const bookingParams = useBookingParams();

  // Try to get cart context - will be undefined if not in CartProvider
  let cartCount = 0;
  let handleCartClick: (() => void) | undefined;

  try {
    // This will throw if not in CartProvider, which is fine for non-shop pages
    const cart = useCart();
    cartCount = cart.getCartCount();
    handleCartClick = () => {
      setShowCartInSidebar(true);
      setIsSidebarOpen(true);
    };
  } catch (e) {
    // Cart context not available (normal for non-shop pages)
  }

  // Reset cart view when sidebar closes
  useEffect(() => {
    if (!isSidebarOpen) {
      setShowCartInSidebar(false);
    }
  }, [isSidebarOpen]);

  // Set sidebar open on desktop by default
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    // Set initial state
    handleResize();

    // Listen for resize
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Auto-open booking panel if URL params indicate it
  useEffect(() => {
    if (bookingParams.openBooking && (bookingParams.service || bookingParams.package)) {
      if (bookingParams.service) {
        setSelectedService(bookingParams.service);
      }
      setIsBookingSidePanelOpen(true);
    }
  }, [bookingParams.openBooking, bookingParams.service, bookingParams.package]);

  // Calculate sidebar width based on page
  const sidebarWidth = isShopPage ? '320px' : '260px';

  return (
    <div className={`relative min-h-screen bg-white overflow-x-hidden ${playfair.variable}`}>
      <style jsx global>{`
        :root {
          --font-playfair: ${playfair.style.fontFamily};
        }
      `}</style>

      {/* Global Top Bar */}
      <TopBar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
        showCart={isShopPage}
        cartCount={cartCount}
        onCartClick={handleCartClick}
        onSearchClick={() => setIsSearchModalOpen(true)}
      />

      {/* Render different sidebar based on page */}
      {isShopPage ? (
        <ShopSidebar
          isOpen={isSidebarOpen}
          onToggle={toggleSidebar}
          initialNavigationLevel={showCartInSidebar ? 'cart' : undefined}
        />
      ) : (
        <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
      )}

      {/* Service Search Modal */}
      <ServiceSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectService={(serviceCode) => {
          setSelectedService(serviceCode);
          setIsBookingSidePanelOpen(true);
        }}
      />

      {/* Booking Side Panel */}
      <BookingSidePanel
        isOpen={isBookingSidePanelOpen}
        onClose={() => {
          setIsBookingSidePanelOpen(false);
          setSelectedService(null);
        }}
        service={selectedService}
        customPackage={bookingParams.package ? {
          id: bookingParams.package,
          title: bookingParams.packageTitle || 'Custom Package',
          price: parseFloat(bookingParams.packagePrice || '0'),
          description: '',
          features: []
        } : undefined}
        initialData={{
          personal: {
            fullName: bookingParams.fullName,
            email: bookingParams.email,
            phone: bookingParams.phone,
            dob: bookingParams.dob,
            gender: bookingParams.gender,
            addressLine1: bookingParams.addressLine1,
            addressLine2: bookingParams.addressLine2,
            city: bookingParams.city,
            postalCode: bookingParams.postalCode,
            country: bookingParams.country,
            marketing: bookingParams.marketing?.toString()
          },
          health: {
            allergies: bookingParams.allergies,
            medications: bookingParams.medications,
            conditions: bookingParams.conditions
          },
          appointment: {
            appointmentDate: bookingParams.appointmentDate,
            appointmentTime: bookingParams.appointmentTime
          }
        }}
      />

      {/* Main Content - pushes to the right when sidebar is open on desktop only */}
      <div
        className="transition-all duration-200 ease-out lg:ml-0"
        style={{
          marginLeft: typeof window !== 'undefined' && window.innerWidth >= 1024 && isSidebarOpen ? sidebarWidth : '0',
          paddingTop: '64px', // Account for fixed top bar height
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Wrapper to handle cart context error and Suspense boundary
export default function GlobalSidebarWrapper({ children }: GlobalSidebarWrapperProps) {
  return (
    <Suspense fallback={<div>{children}</div>}>
      <GlobalSidebarWrapperContent>{children}</GlobalSidebarWrapperContent>
    </Suspense>
  );
}
