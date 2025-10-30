export async function sendEmailViaAPI(options: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const { to, subject, html, text } = options;
  
  // Direct API call to SendGrid
  const payload = {
    personalizations: [
      {
        to: [{ email: to }],
        subject: subject
      }
    ],
    from: {
      email: process.env.SENDGRID_FROM_EMAIL || 'team@thewellnesslondon.com',
      name: 'The Wellness'
    },
    content: [
      {
        type: 'text/plain',
        value: text || 'Please view this email in HTML'
      },
      {
        type: 'text/html',
        value: html
      }
    ],
    mail_settings: {
      sandbox_mode: {
        enable: false
      }
    },
    tracking_settings: {
      click_tracking: {
        enable: false
      },
      open_tracking: {
        enable: false
      }
    }
  };

  console.log('\n=== SENDING VIA SENDGRID API DIRECTLY ===');
  console.log('To:', to);
  console.log('Subject:', subject);
  console.log('Content types:', payload.content.map(c => c.type));
  
  try {
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('SendGrid API error:', response.status, errorText);
      throw new Error(`SendGrid API error: ${response.status}`);
    }

    console.log('✓ Email sent successfully via API');
    console.log('Response status:', response.status);
    return { success: true, status: response.status };
  } catch (error) {
    console.error('✗ Error sending email:', error);
    throw error;
  }
}