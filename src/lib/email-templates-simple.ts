// Simplified email templates with aggressive inline styles for better HTML rendering

export function generateSimpleBookingEmail(data: any) {
  const { appointmentDate, appointmentTime, treatmentType } = data;
  
  const treatmentNames: Record<string, string> = {
    'free_consultation': 'Health Check',
    'blood_test': 'Blood Biomarkers Test',
    'facial': 'Facial Treatment',
    'weight': 'Weight Optimisation',
    'iv': 'IV Therapy',
    'gp': 'Private GP Consultation',
    'prp': 'PRP Treatment'
  };
  
  const treatmentName = treatmentNames[treatmentType] || 'Wellness Treatment';
  
  return `<html>
<body style="margin:0;padding:0;font-family:Arial,sans-serif;background-color:#f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5;">
    <tr>
      <td align="center" style="padding:40px 0;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:8px;">
          <!-- Header -->
          <tr>
            <td align="center" style="padding:60px 40px 40px 40px;">
              <h1 style="margin:0;font-family:Georgia,serif;font-size:42px;color:#000000;">The Wellness</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td align="center" style="padding:0 40px 40px 40px;">
              <p style="margin:0 0 10px 0;font-size:12px;color:#6bb6b8;text-transform:uppercase;letter-spacing:2px;">CONFIRMED</p>
              <h2 style="margin:0 0 40px 0;font-size:26px;color:#000000;font-weight:normal;">Your ${treatmentName} is booked</h2>
              
              <!-- Details Table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #eeeeee;">
                <tr>
                  <td style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:12px;color:#999999;text-transform:uppercase;">DATE</span>
                  </td>
                  <td align="right" style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:16px;color:#000000;">${appointmentDate}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:12px;color:#999999;text-transform:uppercase;">TIME</span>
                  </td>
                  <td align="right" style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:16px;color:#000000;">${appointmentTime}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:12px;color:#999999;text-transform:uppercase;">LOCATION</span>
                  </td>
                  <td align="right" style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:16px;color:#000000;">Unit 4, 10 Portman Square<br>London W1H 6AZ</span>
                  </td>
                </tr>
              </table>
              
              <!-- Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:40px 0;">
                    <a href="#" style="display:inline-block;padding:16px 40px;background-color:#000000;color:#ffffff;text-decoration:none;border-radius:25px;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Add to Calendar</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td align="center" style="padding:40px;border-top:1px solid #eeeeee;">
              <p style="margin:0;font-size:14px;color:#666666;line-height:22px;">
                Please arrive 10 minutes early.<br>
                If you need to reschedule, let us know 24 hours in advance.
              </p>
              <p style="margin:20px 0 0 0;font-size:12px;color:#999999;">
                team@thewellnesslondon.com
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function generateSimpleReceiptEmail(data: any) {
  const { treatmentName, amount, date, paymentMethod, receiptNumber } = data;
  
  return `<html>
<body style="margin:0;padding:0;font-family:Arial,sans-serif;background-color:#f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5;">
    <tr>
      <td align="center" style="padding:40px 0;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:8px;">
          <!-- Header -->
          <tr>
            <td align="center" style="padding:60px 40px 40px 40px;">
              <h1 style="margin:0;font-family:Georgia,serif;font-size:42px;color:#000000;">The Wellness</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td align="center" style="padding:0 40px 40px 40px;">
              <h2 style="margin:0 0 10px 0;font-size:26px;color:#000000;font-weight:normal;">${treatmentName}</h2>
              <p style="margin:0 0 40px 0;font-size:12px;color:#6bb6b8;text-transform:uppercase;letter-spacing:2px;">SUCCESSFULLY BOOKED</p>
              
              <!-- Details Table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #eeeeee;">
                <tr>
                  <td style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:12px;color:#999999;text-transform:uppercase;">AMOUNT</span>
                  </td>
                  <td align="right" style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:16px;color:#000000;font-weight:bold;">${amount}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:12px;color:#999999;text-transform:uppercase;">DATE</span>
                  </td>
                  <td align="right" style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:16px;color:#000000;">${date}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:12px;color:#999999;text-transform:uppercase;">METHOD</span>
                  </td>
                  <td align="right" style="padding:20px 0;border-bottom:1px solid #eeeeee;">
                    <span style="font-size:16px;color:#000000;">${paymentMethod}</span>
                  </td>
                </tr>
              </table>
              
              <p style="margin:40px 0 20px 0;font-size:14px;color:#666666;">
                We'll see you soon. Check your inbox for appointment details.
              </p>
              
              <p style="margin:0;font-size:12px;color:#cccccc;">
                ${receiptNumber}
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td align="center" style="padding:40px;border-top:1px solid #eeeeee;">
              <p style="margin:0;font-size:12px;color:#999999;">
                The Wellness<br>
                Unit 4, 10 Portman Square<br>
                London W1H 6AZ<br>
                team@thewellnesslondon.com
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}