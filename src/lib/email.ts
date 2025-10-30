// Email sending utility
// This is a placeholder - you would integrate with your actual email service (SendGrid, etc.)

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  // In production, this would integrate with your email service
  // For now, just log the email that would be sent
  console.log('Email would be sent:', {
    to,
    subject,
    htmlLength: html.length,
  });
  
  // Return success for now
  return { success: true };
}