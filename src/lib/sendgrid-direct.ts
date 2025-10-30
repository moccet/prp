import sgMail from '@sendgrid/mail';

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  from?: {
    email: string;
    name: string;
  };
}

export async function sendEmailDirect(options: EmailOptions) {
  const { to, subject, html, text, from } = options;
  
  // Create a more explicit message structure
  const msg = {
    to: to,
    from: from || {
      email: process.env.SENDGRID_FROM_EMAIL || 'team@thewellnesslondon.com',
      name: 'The Wellness'
    },
    subject: subject,
    // Force text/html content type - DO NOT include text version
    html: html,
    // Explicitly set mail settings
    mailSettings: {
      sandboxMode: {
        enable: false
      }
    },
    // Disable all tracking to avoid any HTML modifications
    trackingSettings: {
      clickTracking: {
        enable: false,
        enableText: false
      },
      openTracking: {
        enable: false
      },
      subscriptionTracking: {
        enable: false
      }
    }
  };

  console.log('\n=== SENDING EMAIL WITH DIRECT METHOD ===');
  console.log('To:', to);
  console.log('Subject:', subject);
  console.log('Has HTML:', !!html);
  console.log('HTML length:', html.length);
  console.log('First 200 chars of HTML:', html.substring(0, 200));
  
  try {
    const response = await sgMail.send(msg);
    console.log('✓ Email sent successfully via direct method');
    console.log('Response:', response[0].statusCode, response[0].headers);
    return response;
  } catch (error: any) {
    console.error('✗ SendGrid direct error:', error);
    if (error.response) {
      console.error('Error response:', error.response.body);
    }
    throw error;
  }
}

// Simple HTML stripper for plain text version
function stripHtml(html: string): string {
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/g, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}