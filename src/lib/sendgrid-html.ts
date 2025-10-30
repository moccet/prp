import sgMail from '@sendgrid/mail';

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  from?: {
    email: string;
    name: string;
  };
}

export async function sendHtmlEmail(options: EmailOptions) {
  const { to, subject, html, from } = options;
  
  // Use personalizations for better HTML support
  const msg = {
    to: to,
    from: from || {
      email: process.env.SENDGRID_FROM_EMAIL || 'team@thewellnesslondon.com',
      name: 'The Wellness'
    },
    subject: subject,
    html: html,
    // Disable tracking to avoid issues
    trackingSettings: {
      clickTracking: { enable: false },
      openTracking: { enable: false },
      subscriptionTracking: { enable: false }
    }
  };

  console.log('\n=== SENDING HTML EMAIL ===');
  console.log('To:', to);
  console.log('Subject:', subject);
  console.log('Content type:', 'text/html');
  console.log('HTML preview:', html.substring(0, 150) + '...');
  
  try {
    const response = await sgMail.send(msg);
    console.log('✓ Email sent successfully');
    console.log('Response status:', response[0].statusCode);
    return response;
  } catch (error: any) {
    console.error('✗ SendGrid error:', error.message);
    if (error.response?.body) {
      console.error('Error details:', JSON.stringify(error.response.body, null, 2));
    }
    throw error;
  }
}