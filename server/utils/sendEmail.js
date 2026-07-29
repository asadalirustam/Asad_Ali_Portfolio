import nodemailer from 'nodemailer';

export async function sendEmail({ name, email, message }) {
  const user = process.env.EMAIL_USER || 'asadalirustam703@gmail.com';
  const pass = process.env.EMAIL_PASS || 'cfsergcqvrcjntvn';

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // TLS 465
    auth: {
      user: user,
      pass: pass,
    },
  });

  const mailOptions = {
    from: `"Portfolio Contact Form" <${user}>`,
    to: 'asadalirustam703@gmail.com',
    replyTo: email,
    subject: `🌐 New Portfolio Message from ${name}`,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: #0B0F14; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08);">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #161B22, #1C2128); padding: 30px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.08);">
          <h1 style="color: #EDEFF2; font-size: 24px; margin: 0 0 8px; font-weight: 700;">New Contact Message</h1>
          <p style="color: #9AA4B2; font-size: 14px; margin: 0;">From your Portfolio Website</p>
        </div>
        
        <!-- Content -->
        <div style="padding: 30px;">
          <div style="margin-bottom: 20px;">
            <p style="color: #9AA4B2; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 4px; font-weight: 600;">Sender Name</p>
            <p style="color: #EDEFF2; font-size: 16px; margin: 0; font-weight: 500;">${name}</p>
          </div>
          
          <div style="margin-bottom: 20px;">
            <p style="color: #9AA4B2; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 4px; font-weight: 600;">Sender Email</p>
            <p style="color: #7FA8C9; font-size: 16px; margin: 0;">
              <a href="mailto:${email}" style="color: #7FA8C9; text-decoration: none; font-weight: 500;">${email}</a>
            </p>
          </div>
          
          <div style="margin-bottom: 0;">
            <p style="color: #9AA4B2; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px; font-weight: 600;">Message</p>
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 18px;">
              <p style="color: #EDEFF2; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        </div>
        
        <!-- Footer -->
        <div style="background: #161B22; padding: 16px 30px; text-align: center; border-top: 1px solid rgba(255,255,255,0.08);">
          <p style="color: #9AA4B2; font-size: 12px; margin: 0;">
            Sent from <span style="color: #C9A24B; font-weight: 600;">Asad Ali Rustam</span>'s Personal Portfolio
          </p>
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
}
