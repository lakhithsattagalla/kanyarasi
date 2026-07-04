const nodemailer = require('nodemailer');

const sendVerificationEmail = async (email, code) => {
  const host = process.env.EMAIL_HOST;
  const port = process.env.EMAIL_PORT;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const from = process.env.EMAIL_FROM || '"AI Rural Healthcare Guardian" <no-reply@example.com>';

  // Check if SMTP settings are configured
  if (!host || !user || !pass) {
    console.log('\n==================================================');
    console.log(`[DEVELOPMENT VERIFICATION EMAIL]`);
    console.log(`To: ${email}`);
    console.log(`Verification OTP Code: ${code}`);
    console.log(`Please copy this code to verify the registration.`);
    console.log('==================================================\n');
    return { success: true, loggedToConsole: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: parseInt(port, 10) || 587,
      secure: port === '465', // true for 465, false for other ports
      auth: {
        user,
        pass,
      },
    });

    const info = await transporter.sendMail({
      from,
      to: email,
      subject: `${code} is your Email Verification Code`,
      text: `Welcome to AI Rural Healthcare Guardian!\n\nYour 6-digit verification code is: ${code}\n\nThis code will expire in 15 minutes.\n\nIf you did not request this email, please ignore it.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #0f172a; margin-bottom: 24px; font-weight: 600;">Verify Your Email Address</h2>
          <p style="color: #475569; font-size: 16px; line-height: 24px;">Welcome to AI Rural Healthcare Guardian! Thank you for registering. Please use the following 6-digit verification code to complete your registration:</p>
          <div style="background-color: #f8fafc; padding: 16px; text-align: center; border-radius: 8px; margin: 24px 0;">
            <span style="font-size: 32px; font-weight: 700; letter-spacing: 6px; color: #1e3a8a;">${code}</span>
          </div>
          <p style="color: #64748b; font-size: 14px;">This code will expire in 15 minutes. If it expires, you can request a new verification code from the registration page.</p>
          <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
          <p style="color: #94a3b8; font-size: 12px;">If you did not request this verification, please ignore this email.</p>
        </div>
      `,
    });

    console.log(`[Verification Email Sent] Message ID: ${info.messageId} to ${email}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending verification email:', error);
    // Even if sending fails, we log it to console to allow developers/testers to bypass it
    console.log('\n==================================================');
    console.log(`[FALLBACK VERIFICATION EMAIL due to SMTP Error]`);
    console.log(`To: ${email}`);
    console.log(`Verification OTP Code: ${code}`);
    console.log(`Please copy this code to verify the registration.`);
    console.log('==================================================\n');
    return { success: false, error: error.message, loggedToConsole: true };
  }
};

module.exports = { sendVerificationEmail };
