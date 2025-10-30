import { BloodTestPackage } from '@/lib/abandonedBookings';

export type ExtendedBloodTestPackage = BloodTestPackage | 'lifestyle' | 'hormone' | 'executive';

export function getBloodTestFollowUpEmailTemplate(
  booking: any,
  packageType: ExtendedBloodTestPackage = 'lifestyle'
): string {
  const paymentIntentId = booking.paymentIntentId;
  const resumeUrl = `https://thewellnesslondon.com/booking/resume?payment_intent=${paymentIntentId}&package=${packageType}`;
  
  switch (packageType) {
    case 'hormone':
      return getHormoneEmailTemplate(resumeUrl);
    case 'executive':
      return getExecutiveEmailTemplate(resumeUrl);
    case 'lifestyle':
    default:
      return getLifestyleEmailTemplate(resumeUrl);
  }
}

function getLifestyleEmailTemplate(resumeUrl: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Lifestyle Panel is Waiting - The Wellness</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; background-color: #fafaf8;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fafaf8;">
        <tr>
            <td align="center" style="padding: 45px 20px;">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 440px;">
                    
                    <!-- Logo -->
                    <tr>
                        <td align="center" style="padding-bottom: 35px;">
                            <div style="font-size: 24px; font-weight: 300; letter-spacing: -0.5px; color: #000000; font-family: Georgia, 'Times New Roman', serif;">
                                The Wellness
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Personal Greeting -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 14px; color: #7a7a7a; text-align: center; letter-spacing: 0.3px;">
                                welcome back
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Hero -->
                    <tr>
                        <td style="padding-bottom: 24px;">
                            <div style="font-size: 20px; line-height: 1.35; color: #0033FF; font-weight: 500; letter-spacing: -0.3px;">
                                Your body is telling you something.<br>
                                Time to listen.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Main Message -->
                    <tr>
                        <td style="padding-bottom: 20px;">
                            <div style="font-size: 15px; line-height: 1.65; color: #3a3a3a;">
                                37 essential biomarkers provide a complete picture of your health. The Lifestyle Panel reveals what's affecting your energy, vitality, and wellbeing—from vitamin deficiencies to hidden inflammation.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Exclusive Offer -->
                    <tr>
                        <td style="padding-bottom: 20px;">
                            <div style="font-size: 15px; line-height: 1.65; color: #3a3a3a;">
                                Your exclusive code: <span style="font-weight: 600; color: #000000;">WELLNESSCLUB</span><br>
                                Save £40. Valid 48 hours.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Social Proof -->
                    <tr>
                        <td style="padding: 25px 20px; margin-bottom: 25px; background-color: #ffffff; border-left: 3px solid #0033FF;">
                            <div style="font-size: 14px; line-height: 1.6; color: #4a4a4a; font-style: italic;">
                                "The Lifestyle Panel identified vitamin D deficiency and high inflammation markers. Simple changes made a massive difference to my energy levels. I wish I'd done this years ago."
                            </div>
                            <div style="font-size: 13px; color: #7a7a7a; margin-top: 10px;">
                                — Michael R., Chelsea
                            </div>
                        </td>
                    </tr>
                    
                    <!-- What's Included -->
                    <tr>
                        <td style="padding-bottom: 25px; padding-top: 25px;">
                            <div style="font-size: 14px; line-height: 1.8; color: #5a5a5a;">
                                <strong style="color: #000000;">Your Lifestyle Panel includes:</strong><br>
                                <span style="color: #0033FF;">✓</span> Full Blood Count<br>
                                <span style="color: #0033FF;">✓</span> Liver & Kidney Function<br>
                                <span style="color: #0033FF;">✓</span> Cholesterol Profile<br>
                                <span style="color: #0033FF;">✓</span> Diabetes Screen<br>
                                <span style="color: #0033FF;">✓</span> Vitamin D & B12<br>
                                <span style="color: #0033FF;">✓</span> Iron Studies<br>
                                <span style="color: #0033FF;">✓</span> Inflammation Markers<br>
                                <span style="color: #0033FF;">✓</span> 30-minute GP consultation<br>
                                <span style="color: #0033FF;">✓</span> Personal wellness action plan
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Price -->
                    <tr>
                        <td style="padding-bottom: 30px;">
                            <div style="font-size: 16px; color: #000000; text-align: center;">
                                <span style="text-decoration: line-through; color: #9a9a9a;">£400</span> 
                                <span style="font-weight: 600;">£360</span> with your code
                            </div>
                        </td>
                    </tr>
                    
                    <!-- CTA -->
                    <tr>
                        <td style="padding-bottom: 16px;">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td>
                                        <a href="${resumeUrl}" style="display: block; padding: 17px 30px; background-color: #000000; color: #ffffff; text-decoration: none; font-size: 14px; letter-spacing: 0.5px; font-weight: 500; text-align: center; text-transform: uppercase;">
                                            Complete Your Booking
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Urgency -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 13px; color: #7a7a7a; text-align: center;">
                                5 slots remaining this week
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Tagline -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 14px; line-height: 1.6; color: #5a5a5a; text-align: center; font-style: italic;">
                                Good health starts with understanding.<br>
                                Get your answers today.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Support -->
                    <tr>
                        <td style="padding-bottom: 25px;">
                            <div style="font-size: 13px; color: #7a7a7a; text-align: center;">
                                Questions? WhatsApp us: +44 7961 280835<br>
                                Monday to Saturday, 8am–8pm
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding-top: 25px; border-top: 1px solid #e8e8e8;">
                            <div style="font-size: 12px; color: #9a9a9a; text-align: center; line-height: 1.6;">
                                The Wellness · London<br>
                                <a href="https://thewellnesslondon.com/unsubscribe" style="color: #9a9a9a; text-decoration: underline;">Unsubscribe</a>
                            </div>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
  `;
}

function getHormoneEmailTemplate(resumeUrl: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Hormone Panel is Waiting - The Wellness</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; background-color: #fafaf8;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fafaf8;">
        <tr>
            <td align="center" style="padding: 45px 20px;">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 440px;">
                    
                    <!-- Logo -->
                    <tr>
                        <td align="center" style="padding-bottom: 35px;">
                            <div style="font-size: 24px; font-weight: 300; letter-spacing: -0.5px; color: #000000; font-family: Georgia, 'Times New Roman', serif;">
                                The Wellness
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Personal Greeting -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 14px; color: #7a7a7a; text-align: center; letter-spacing: 0.3px;">
                                welcome back
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Hero -->
                    <tr>
                        <td style="padding-bottom: 24px;">
                            <div style="font-size: 20px; line-height: 1.35; color: #0033FF; font-weight: 500; letter-spacing: -0.3px;">
                                That fatigue isn't "just stress."<br>
                                Those symptoms aren't "just age."
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Main Message -->
                    <tr>
                        <td style="padding-bottom: 20px;">
                            <div style="font-size: 15px; line-height: 1.65; color: #3a3a3a;">
                                52 hormone biomarkers reveal what's really happening. The Hormone Panel uncovers the hidden imbalances affecting your energy, mood, and metabolism.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Exclusive Offer -->
                    <tr>
                        <td style="padding-bottom: 20px;">
                            <div style="font-size: 15px; line-height: 1.65; color: #3a3a3a;">
                                Your exclusive code: <span style="font-weight: 600; color: #000000;">WELLNESSCLUB</span><br>
                                Save £50. Valid 48 hours.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Social Proof -->
                    <tr>
                        <td style="padding: 25px 20px; margin-bottom: 25px; background-color: #ffffff; border-left: 3px solid #0033FF;">
                            <div style="font-size: 14px; line-height: 1.6; color: #4a4a4a; font-style: italic;">
                                "The Hormone Panel identified low thyroid function that explained years of fatigue and brain fog. My GP's basic tests always came back 'normal.' Within weeks of treatment, I felt like myself again."
                            </div>
                            <div style="font-size: 13px; color: #7a7a7a; margin-top: 10px;">
                                — Sarah L., Belgravia
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Value Points -->
                    <tr>
                        <td style="padding-bottom: 25px; padding-top: 25px;">
                            <div style="font-size: 14px; line-height: 1.8; color: #5a5a5a;">
                                <span style="color: #0033FF;">✓</span> 30-minute consultation with senior GP<br>
                                <span style="color: #0033FF;">✓</span> Personal wellness action plan<br>
                                <span style="color: #0033FF;">✓</span> Results in 48 hours
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Price -->
                    <tr>
                        <td style="padding-bottom: 30px;">
                            <div style="font-size: 16px; color: #000000; text-align: center;">
                                <span style="text-decoration: line-through; color: #9a9a9a;">£500</span> 
                                <span style="font-weight: 600;">£450</span> with your code
                            </div>
                        </td>
                    </tr>
                    
                    <!-- CTA -->
                    <tr>
                        <td style="padding-bottom: 16px;">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td>
                                        <a href="${resumeUrl}" style="display: block; padding: 17px 30px; background-color: #000000; color: #ffffff; text-decoration: none; font-size: 14px; letter-spacing: 0.5px; font-weight: 500; text-align: center; text-transform: uppercase;">
                                            Complete Your Booking
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Urgency -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 13px; color: #7a7a7a; text-align: center;">
                                4 slots remaining this week
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Tagline -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 14px; line-height: 1.6; color: #5a5a5a; text-align: center; font-style: italic;">
                                Hormonal health is the foundation of vitality.<br>
                                Know yours today. Feel different tomorrow.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Support -->
                    <tr>
                        <td style="padding-bottom: 25px;">
                            <div style="font-size: 13px; color: #7a7a7a; text-align: center;">
                                Questions? WhatsApp us: +44 7961 280835<br>
                                Monday to Saturday, 8am–8pm
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding-top: 25px; border-top: 1px solid #e8e8e8;">
                            <div style="font-size: 12px; color: #9a9a9a; text-align: center; line-height: 1.6;">
                                The Wellness · London<br>
                                <a href="https://thewellnesslondon.com/unsubscribe" style="color: #9a9a9a; text-decoration: underline;">Unsubscribe</a>
                            </div>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
  `;
}

function getExecutiveEmailTemplate(resumeUrl: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Executive Panel is Waiting - The Wellness</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; background-color: #fafaf8;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fafaf8;">
        <tr>
            <td align="center" style="padding: 45px 20px;">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 440px;">
                    
                    <!-- Logo -->
                    <tr>
                        <td align="center" style="padding-bottom: 35px;">
                            <div style="font-size: 24px; font-weight: 300; letter-spacing: -0.5px; color: #000000; font-family: Georgia, 'Times New Roman', serif;">
                                The Wellness
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Personal Greeting -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 14px; color: #7a7a7a; text-align: center; letter-spacing: 0.3px;">
                                welcome back
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Hero -->
                    <tr>
                        <td style="padding-bottom: 24px;">
                            <div style="font-size: 20px; line-height: 1.35; color: #0033FF; font-weight: 500; letter-spacing: -0.3px;">
                                You were this close to knowing everything about your health.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Main Message -->
                    <tr>
                        <td style="padding-bottom: 20px;">
                            <div style="font-size: 15px; line-height: 1.65; color: #3a3a3a;">
                                60+ biomarkers. One complete picture. The Executive Panel reveals what standard tests miss—the subclinical imbalances affecting your energy, mood, and performance today.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Exclusive Offer -->
                    <tr>
                        <td style="padding-bottom: 20px;">
                            <div style="font-size: 15px; line-height: 1.65; color: #3a3a3a;">
                                Your exclusive code: <span style="font-weight: 600; color: #000000;">WELLNESSCLUB</span><br>
                                Save £65. Valid 48 hours.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Social Proof -->
                    <tr>
                        <td style="padding: 25px 20px; margin-bottom: 25px; background-color: #ffffff; border-left: 3px solid #0033FF;">
                            <div style="font-size: 14px; line-height: 1.6; color: #4a4a4a; font-style: italic;">
                                "The Executive Panel revealed vitamin D deficiency and borderline thyroid issues my GP tests missed. Six months later, I feel like a different person."
                            </div>
                            <div style="font-size: 13px; color: #7a7a7a; margin-top: 10px;">
                                — James K., Marylebone
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Value Points -->
                    <tr>
                        <td style="padding-bottom: 25px; padding-top: 25px;">
                            <div style="font-size: 14px; line-height: 1.8; color: #5a5a5a;">
                                <span style="color: #0033FF;">✓</span> 45-minute consultation with senior GP<br>
                                <span style="color: #0033FF;">✓</span> Personal wellness action plan<br>
                                <span style="color: #0033FF;">✓</span> Results in 48 hours
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Price -->
                    <tr>
                        <td style="padding-bottom: 30px;">
                            <div style="font-size: 16px; color: #000000; text-align: center;">
                                <span style="text-decoration: line-through; color: #9a9a9a;">£650</span> 
                                <span style="font-weight: 600;">£585</span> with your code
                            </div>
                        </td>
                    </tr>
                    
                    <!-- CTA -->
                    <tr>
                        <td style="padding-bottom: 16px;">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td>
                                        <a href="${resumeUrl}" style="display: block; padding: 17px 30px; background-color: #000000; color: #ffffff; text-decoration: none; font-size: 14px; letter-spacing: 0.5px; font-weight: 500; text-align: center; text-transform: uppercase;">
                                            Complete Your Booking
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Urgency -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 13px; color: #7a7a7a; text-align: center;">
                                3 slots remaining this week
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Tagline -->
                    <tr>
                        <td style="padding-bottom: 35px;">
                            <div style="font-size: 14px; line-height: 1.6; color: #5a5a5a; text-align: center; font-style: italic;">
                                Prevention is always more effective than treatment.
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Support -->
                    <tr>
                        <td style="padding-bottom: 25px;">
                            <div style="font-size: 13px; color: #7a7a7a; text-align: center;">
                                Questions? WhatsApp us: +44 7961 280835<br>
                                Monday to Saturday, 8am–8pm
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding-top: 25px; border-top: 1px solid #e8e8e8;">
                            <div style="font-size: 12px; color: #9a9a9a; text-align: center; line-height: 1.6;">
                                The Wellness · Portman Square · London<br>
                                <a href="https://thewellnesslondon.com/unsubscribe" style="color: #9a9a9a; text-decoration: underline;">Unsubscribe</a>
                            </div>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
  `;
}