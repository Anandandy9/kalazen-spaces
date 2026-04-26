import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = process.env.RESEND_FROM || 'Kalazen Spaces <noreply@kalazenspaces.com>';
const TO_EMAIL = process.env.INQUIRY_EMAIL || 'design@kalazenspaces.com';

const TIER_LABELS = {
  essential: 'Essential — Budget Interiors',
  mid: 'Mid — Quality & Value',
  premium: 'Signature — Premium Interiors',
  unsure: 'Not sure yet',
};

const SPACE_LABELS = {
  apartment: 'Apartment / Flat',
  'independent-home': 'Independent Home / Villa',
  commercial: 'Commercial Space',
  modular: 'Modular Kitchen / Wardrobe',
  other: 'Other',
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, spaceType, budgetTier, area, location, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const field = (label, value) =>
    value
      ? `<div class="field"><div class="label">${label}</div><div class="value">${value}</div></div>`
      : '';

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { margin: 0; padding: 0; background: #FAF8F3; font-family: Georgia, serif; color: #2C2A27; }
  .wrap { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
  .header { border-bottom: 2px solid #C8602A; padding-bottom: 20px; margin-bottom: 32px; }
  .logo { font-family: Arial, sans-serif; font-size: 1.3rem; letter-spacing: 0.22em; font-weight: 400; }
  .logo span { color: #C8602A; }
  h1 { font-size: 1.7rem; font-weight: 300; color: #2C2A27; margin: 0 0 8px; }
  .subtitle { color: #7A7269; font-size: 0.95rem; margin-bottom: 28px; }
  .field { margin-bottom: 16px; }
  .label { font-family: Arial, sans-serif; font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: #9E9189; margin-bottom: 3px; }
  .value { font-size: 1rem; color: #2C2A27; }
  .value a { color: #C8602A; text-decoration: none; }
  .message-box { background: #F0EBE4; padding: 20px 24px; border-left: 3px solid #C8602A; margin-top: 24px; }
  .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #E0D8CF; font-family: Arial, sans-serif; font-size: 0.78rem; color: #B5A99A; }
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <div class="logo">KALA<span>Z</span>EN SPACES</div>
  </div>
  <h1>New Design Inquiry</h1>
  <p class="subtitle">A potential client submitted an inquiry through kalazenspaces.com.</p>

  ${field('Name', name)}
  ${field('Email', `<a href="mailto:${email}">${email}</a>`)}
  ${field('Phone', phone)}
  ${field('Location', location)}
  ${field('Type of Space', SPACE_LABELS[spaceType] || spaceType)}
  ${field('Budget Tier', TIER_LABELS[budgetTier] || budgetTier)}
  ${field('Approximate Area', area)}

  <div class="message-box">
    <div class="label" style="margin-bottom:10px;">Message / Vision</div>
    <div class="value" style="line-height:1.85;white-space:pre-wrap;">${message}</div>
  </div>

  <div class="footer">Received ${timestamp} IST · kalazenspaces.com</div>
</div>
</body>
</html>`;

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    reply_to: email,
    subject: `New Inquiry from ${name} — Kalazen Spaces`,
    html,
    text: [
      `New inquiry from ${name} (${email})`,
      phone ? `Phone: ${phone}` : '',
      location ? `Location: ${location}` : '',
      spaceType ? `Space: ${SPACE_LABELS[spaceType] || spaceType}` : '',
      budgetTier ? `Budget: ${TIER_LABELS[budgetTier] || budgetTier}` : '',
      area ? `Area: ${area}` : '',
      '',
      'Message:',
      message,
    ].filter(Boolean).join('\n'),
  });

  if (error) {
    console.error('Resend error:', error);
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }

  return res.status(200).json({ success: true });
}
