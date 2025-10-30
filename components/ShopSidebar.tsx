'use client';

import { useState, useEffect } from 'react';
import { PanelLeft, PanelLeftClose, ChevronRight, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '../contexts/CartContext';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

interface ShopSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  initialNavigationLevel?: NavigationLevel;
}

type NavigationLevel = 'main' | 'categories' | 'services' | 'cart';

const ShopSidebar = ({ isOpen, onToggle, initialNavigationLevel }: ShopSidebarProps) => {
  const [isOverHero, setIsOverHero] = useState(true);
  const [navigationLevel, setNavigationLevel] = useState<NavigationLevel>(initialNavigationLevel || 'main');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { cart, updateQuantity, getCartCount, getCartTotal } = useCart();

  // Update navigation level when initialNavigationLevel changes
  useEffect(() => {
    if (initialNavigationLevel) {
      setNavigationLevel(initialNavigationLevel);
    }
  }, [initialNavigationLevel]);

  const serviceCategories = {
    diagnostics: {
      label: 'Diagnostics',
      services: [
        { label: 'Blood Panels', href: '/services/blood-tests' },
        { label: 'Private GP', href: '/services/private-gp' },
        { label: 'Medical Imaging', href: '/services/medical-imaging' },
      ]
    },
    treatments: {
      label: 'Treatments',
      services: [
        { label: 'IV Therapy', href: '/services/iv-therapy' },
        { label: 'Weight Optimisation', href: '/services/weight-loss' },
        { label: 'PRP Therapy', href: '/services/prp' },
        { label: 'Facials', href: '/services/facials' },
        { label: 'Prescription Refills', href: '/services/prescription-refills' },
      ]
    },
    specialty: {
      label: 'Specialty',
      services: [
        { label: 'Hormone Therapy', href: '/services/hormone-therapy' },
        { label: 'ADHD & Autism', href: '/services/adhd-autism' },
        { label: 'Wedding Programme', href: '/services/wedding-programme' },
        { label: 'Erectile Dysfunction', href: '/services/erectile-dysfunction' },
        { label: 'Mental Health', href: '/services/mental-health' },
        { label: 'Fertility & IVF', href: '/services/fertility-ivf' },
      ]
    },
    other: {
      label: 'Other',
      services: [
        { label: 'Gut Microbiome', href: '/services/gut-microbiome' },
        { label: 'Sleep Clinic', href: '/services/sleep-clinic' },
        { label: 'Long COVID', href: '/services/long-covid' },
        { label: 'Executive Health', href: '/services/executive-assessment' },
        { label: 'Fit to Fly', href: '/services/fit-to-fly' },
        { label: 'Driver Medicals', href: '/services/driver-medicals' },
      ]
    }
  };

  const navItems = [
    { id: 'ai-doctor', label: 'AI Doctor', href: '/ai-doctor' },
    { id: 'health-check', label: 'Health Check', href: '/services/executive-assessment' },
    { id: 'shop', label: 'Shop', href: '/shop' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollPosition = window.scrollY;
      setIsOverHero(scrollPosition < heroHeight - 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setNavigationLevel('main');
      setSelectedCategory(null);
    }
  }, [isOpen]);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setIsCheckingOut(true);

    try {
      const response = await fetch('/api/shop/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cart }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else if (data.sessionId && stripePromise) {
        const stripe = await stripePromise;
        if (stripe) {
          const { error } = await stripe.redirectToCheckout({
            sessionId: data.sessionId,
          });

          if (error) {
            console.error('Stripe redirect error:', error);
            alert('Failed to redirect to checkout. Please try again.');
          }
        }
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to create checkout session. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed left-0 bg-white transition-all duration-200 ease-out overflow-y-auto ${
          isOpen ? 'w-full lg:w-[320px] z-50' : 'w-0 z-40'
        }`}
        style={{
          top: '64px',
          height: 'calc(100vh - 64px)',
        }}
      >
        <nav className="h-full flex flex-col" style={{ paddingLeft: '40px', paddingRight: '20px', paddingTop: '20px' }}>

          {/* Back Button */}
          {navigationLevel !== 'main' && navigationLevel !== 'cart' && (
            <div style={{ position: 'absolute', top: '20px' }}>
              <button
                onClick={() => {
                  if (navigationLevel === 'services') {
                    setNavigationLevel('categories');
                    setSelectedCategory(null);
                  } else if (navigationLevel === 'categories') {
                    setNavigationLevel('main');
                  }
                }}
                className="flex items-center gap-2 font-normal text-gray-900 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                style={{ fontSize: '16px' }}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            </div>
          )}

          {navigationLevel === 'cart' && (
            <button
              onClick={() => setNavigationLevel('main')}
              className="flex items-center gap-2 font-normal text-gray-900 hover:text-gray-600 transition-colors duration-200 cursor-pointer mb-6"
              style={{ fontSize: '16px' }}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}

          {/* MAIN MENU LEVEL */}
          {navigationLevel === 'main' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', justifyContent: 'center', minHeight: '100%' }}>
              <button
                onClick={() => setNavigationLevel('categories')}
                className="flex items-center justify-between font-normal text-gray-900 hover:text-gray-600 transition-colors duration-200 text-left w-full cursor-pointer"
                style={{ fontSize: '16px' }}
              >
                <span>Services</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="block font-normal text-gray-900 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                  style={{ fontSize: '16px' }}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      onToggle();
                    }
                  }}
                >
                  {item.label}
                </Link>
              ))}

              {/* Cart Button */}
              <button
                onClick={() => setNavigationLevel('cart')}
                className="flex items-center justify-between font-normal text-gray-900 hover:text-gray-600 transition-colors duration-200 text-left w-full cursor-pointer mt-4"
                style={{ fontSize: '16px' }}
              >
                <span>Cart ({getCartCount()})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* CATEGORIES LEVEL */}
          {navigationLevel === 'categories' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', justifyContent: 'center', minHeight: '100%' }}>
              {Object.entries(serviceCategories).map(([key, category]) => (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedCategory(key);
                    setNavigationLevel('services');
                  }}
                  className="flex items-center justify-between font-normal text-gray-900 hover:text-gray-600 transition-colors duration-200 text-left w-full cursor-pointer"
                  style={{ fontSize: '16px' }}
                >
                  <span>{category.label}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>
          )}

          {/* SERVICES LEVEL */}
          {navigationLevel === 'services' && selectedCategory && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', justifyContent: 'center', minHeight: '100%' }}>
              {serviceCategories[selectedCategory as keyof typeof serviceCategories].services.map((service, idx) => (
                <Link
                  key={idx}
                  href={service.href}
                  className="block font-normal text-gray-900 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                  style={{ fontSize: '16px' }}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      onToggle();
                    }
                    setNavigationLevel('main');
                    setSelectedCategory(null);
                  }}
                >
                  {service.label}
                </Link>
              ))}
            </div>
          )}

          {/* CART LEVEL */}
          {navigationLevel === 'cart' && (
            <div className="flex flex-col h-full">
              <h2 className="text-xl font-normal mb-6" style={{ fontFamily: 'var(--font-playfair, "Playfair Display", serif)' }}>
                Your Cart ({getCartCount()})
              </h2>

              <div className="flex-1 overflow-y-auto" style={{ marginBottom: '20px' }}>
                {cart.length === 0 ? (
                  <div className="text-gray-500 text-sm">Your cart is empty</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {cart.map(item => (
                      <div key={item.id} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '16px' }}>
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
                          {item.image && (
                            <div
                              style={{
                                width: '60px',
                                height: '60px',
                                backgroundImage: `url(${item.image})`,
                                backgroundSize: 'contain',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                backgroundColor: '#f9f9f9',
                                borderRadius: '8px',
                                flexShrink: 0
                              }}
                            />
                          )}
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>{item.name}</div>
                            <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>{item.brand}</div>
                            <div style={{ fontSize: '14px', fontWeight: 600 }}>£{item.price.toFixed(2)}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            style={{
                              width: '28px',
                              height: '28px',
                              border: '1px solid #e0e0e0',
                              borderRadius: '4px',
                              background: 'white',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '16px'
                            }}
                          >
                            −
                          </button>
                          <span style={{ fontSize: '14px', minWidth: '20px', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            style={{
                              width: '28px',
                              height: '28px',
                              border: '1px solid #e0e0e0',
                              borderRadius: '4px',
                              background: 'white',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '16px'
                            }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '20px', paddingBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>
                    <span>Subtotal</span>
                    <span>£{getCartTotal().toFixed(2)}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    style={{
                      width: '100%',
                      padding: '14px',
                      background: '#000',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: 500,
                      cursor: isCheckingOut ? 'not-allowed' : 'pointer',
                      opacity: isCheckingOut ? 0.6 : 1,
                      transition: 'opacity 0.2s'
                    }}
                  >
                    {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </>
  );
};

export default ShopSidebar;
