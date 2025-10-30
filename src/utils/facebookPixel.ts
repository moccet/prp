// Facebook Pixel tracking utilities

// Declare fbq function for TypeScript
declare global {
  interface Window {
    fbq: (action: string, event: string, data?: Record<string, any>) => void;
  }
}

/**
 * Track a custom Facebook Pixel event
 * @param eventName - Standard event name (ViewContent, Lead, InitiateCheckout, etc.)
 * @param data - Optional event data
 */
export const trackPixelEvent = (
  eventName: string,
  data?: Record<string, any>
) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, data);
  }
};

/**
 * Track when someone views the executive assessment page
 */
export const trackExecutiveAssessmentView = () => {
  trackPixelEvent('ViewContent', {
    content_name: 'Executive Assessment',
    content_category: 'Services',
    value: 499,
    currency: 'GBP',
  });
};

/**
 * Track when someone clicks a booking button
 */
export const trackBookingClick = (packageName: string, price: number) => {
  trackPixelEvent('InitiateCheckout', {
    content_name: packageName,
    content_category: 'Executive Assessment',
    value: price,
    currency: 'GBP',
  });
};

/**
 * Track when someone submits a lead/contact form
 */
export const trackLead = (packageName?: string) => {
  trackPixelEvent('Lead', {
    content_name: packageName || 'General Inquiry',
    content_category: 'Services',
  });
};
