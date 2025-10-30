export async function sendEmailRawAPI(options: {
  to: string;
  subject: string;
  html: string;
}) {
  const { to, subject, html } = options;
  
  const payload = {
    personalizations: [
      {
        to: [{ email: to }]
      }
    ],
    from: {
      email: process.env.SENDGRID_FROM_EMAIL || 'team@thewellnesslondon.com',
      name: 'The Wellness'
    },
    subject: subject,
    content: [
      {
        type: 'text/html',
        value: html
      }
    ]
  };

  console.log('\n=== SENDING VIA RAW SENDGRID API ===');
  console.log('To:', to);
  console.log('Subject:', subject);
  console.log('Payload:', JSON.stringify(payload, null, 2));
  
  try {
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    
    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers);
    
    if (!response.ok) {
      console.error('SendGrid API error:', responseText);
      throw new Error(`SendGrid API error: ${response.status} - ${responseText}`);
    }

    console.log('✓ Email sent successfully via raw API');
    return { success: true, status: response.status };
  } catch (error) {
    console.error('✗ Error sending email:', error);
    throw error;
  }
}