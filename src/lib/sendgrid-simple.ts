import sgMail from '@sendgrid/mail';

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function sendSimpleHtmlEmail(to: string, subject: string, htmlContent: string) {
  // Most basic SendGrid setup possible
  const msg = {
    to,
    from: 'team@thewellnesslondon.com',
    subject,
    html: htmlContent,
  };

  console.log('\n=== SIMPLE HTML EMAIL ===');
  console.log('Sending to:', to);
  console.log('Subject:', subject);
  
  try {
    const [response] = await sgMail.send(msg);
    console.log('✓ Email sent successfully');
    console.log('Status:', response.statusCode);
    return response;
  } catch (error: any) {
    console.error('✗ SendGrid error:', error);
    if (error.response?.body) {
      console.error('Error details:', error.response.body);
    }
    throw error;
  }
}