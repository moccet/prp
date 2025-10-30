// Centralized email template configuration to ensure HTML emails are sent correctly

export const emailConfig = {
  // Force HTML rendering
  headers: {
    'X-Priority': '1',
    'X-MSMail-Priority': 'High',
    'Importance': 'High'
  },
  // Ensure HTML is preferred
  mailSettings: {
    sandboxMode: {
      enable: false
    }
  },
  trackingSettings: {
    clickTracking: {
      enable: false,
      enableText: false
    },
    openTracking: {
      enable: false
    }
  }
};

export const fromEmail = {
  email: process.env.SENDGRID_FROM_EMAIL || 'team@thewellnesslondon.com',
  name: 'The Wellness'
};