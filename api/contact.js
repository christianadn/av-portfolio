import nodemailer from 'nodemailer';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { name, email, message, website } =
    req.body && typeof req.body === 'object' ? req.body : {};

  if (typeof website === 'string' && website.trim()) {
    return res.status(200).json({ ok: true });
  }

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !EMAIL_PATTERN.test(email.trim()) ||
    !message.trim() ||
    name.length > 100 ||
    email.length > 254 ||
    message.length > 5000
  ) {
    return res.status(400).json({ error: 'Please provide a valid name, email, and message.' });
  }

  const gmailUser = process.env.GMAIL_USER?.trim() || 'avchristianadan01@gmail.com';
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  const contactEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'avchristianadan01@gmail.com';

  if (!gmailUser || !gmailAppPassword || !contactEmail) {
    return res.status(503).json({
      error: 'Email delivery is not configured yet. Please try again later.',
    });
  }

  const senderName = name.trim().replace(/[\r\n]+/g, ' ');
  const senderEmail = email.trim();
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: { name: 'Portfolio Contact Form', address: gmailUser },
      to: contactEmail,
      replyTo: { name: senderName, address: senderEmail },
      subject: `Portfolio message from ${senderName}`,
      text: `${message.trim()}\n\n---\nFrom: ${senderName}\nEmail: ${senderEmail}`,
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(
      'Contact email delivery failed:',
      error instanceof Error ? error.message : 'Unknown SMTP error'
    );
    return res.status(502).json({
      error: 'Email delivery failed. Please try again later.',
    });
  }
}
