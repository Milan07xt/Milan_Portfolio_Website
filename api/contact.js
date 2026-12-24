/**
 * Vercel Serverless Function for Contact Submissions
 * Handles contact form submissions on Vercel gracefully.
 */

const { sendContactEmail, isEmailDeliveryConfigured } = require('../lib/contact-mailer');

async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Status check endpoint
  if (req.method === 'GET') {
    return res.status(200).json({
      emailConfigured: isEmailDeliveryConfigured(),
      targetEmail: (process.env.CONTACT_RECIPIENT_EMAIL || process.env.EMAIL_USER || 'rathodmilan216@gmail.com').trim()
    });
  }

  // Only accept POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, number, purpose, subject, message } = req.body || {};
    
    if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Name and email are required' });
    }

    const cleanPurpose = (purpose || '').trim();
    const cleanSubject = (subject || '').trim();
    const storedSubject = cleanPurpose
      ? (cleanSubject && cleanSubject !== cleanPurpose ? `[${cleanPurpose}] ${cleanSubject}` : `[${cleanPurpose}]`)
      : cleanSubject;
    const timestamp = new Date().toISOString();

    // If POSTGRES_URL is configured, try database insertion safely
    if (process.env.POSTGRES_URL) {
      try {
        const { Pool } = require('pg');
        const connectionUrl = process.env.POSTGRES_URL.split('?')[0];
        const pool = new Pool({
          connectionString: connectionUrl,
          ssl: { rejectUnauthorized: false }
        });
        await pool.query(
          `INSERT INTO contacts (name, email, number, subject, message, timestamp) 
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [name, email, number || '', storedSubject, message || '', timestamp]
        );
        await pool.end();
      } catch (dbError) {
        console.warn('Postgres insertion warning (skipped):', dbError.message);
      }
    }

    // Optional CallMeBot WhatsApp notification
    if (process.env.CALLMEBOT_API_KEY) {
      try {
        const notifyMsg = encodeURIComponent(
          `New Portfolio Message\nName: ${name}\nEmail: ${email}\nPhone: ${number || 'N/A'}\nPurpose: ${cleanPurpose || 'N/A'}\nSubject: ${cleanSubject || 'N/A'}\nMessage: ${message || 'N/A'}`
        );
        fetch(`https://api.callmebot.com/whatsapp.php?phone=919327599254&text=${notifyMsg}&apikey=${encodeURIComponent(process.env.CALLMEBOT_API_KEY)}`)
          .catch(botErr => console.warn('CallMeBot notification notice:', botErr.message));
      } catch (botErr) {
        // Silently skip if network unreachable
      }
    }

    // Attempt direct server-side email delivery if SMTP / Resend is configured
    const mailResult = await sendContactEmail({
      name,
      email,
      number,
      purpose: cleanPurpose,
      subject: cleanSubject,
      message,
      timestamp
    });

    return res.status(200).json({
      success: true,
      message: 'Saved',
      emailSent: Boolean(mailResult && mailResult.emailSent),
      targetEmail: (mailResult && mailResult.targetEmail) || 'rathodmilan216@gmail.com'
    });

  } catch (error) {
    console.error('Contact API Error:', error);
    return res.status(500).send(`Failed to process message: ${error.message}`);
  }
}

module.exports = handler;

