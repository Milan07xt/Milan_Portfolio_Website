/**
 * Shared email delivery helper for contact form submissions.
 * Sends directly to rathodmilan216@gmail.com when SMTP (EMAIL_USER + EMAIL_PASS)
 * or Resend (RESEND_API_KEY) credentials are configured.
 */

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isUsableSecret(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/your_|placeholder|example|replace|dummy|app_password|changeme/i.test(trimmed)) return false;
  return true;
}

async function sendContactEmail({ name, email, number, purpose, subject, message, timestamp, meta = {} }) {
  const targetEmail = (process.env.CONTACT_RECIPIENT_EMAIL || process.env.EMAIL_USER || 'rathodmilan216@gmail.com').trim();
  const cleanPurpose = (purpose || '').trim();
  const cleanSubject = subject || cleanPurpose || 'Portfolio Contact Inquiry';
  const mailSubject = cleanPurpose
    ? `[Portfolio — ${cleanPurpose}] ${cleanSubject} — ${name}`
    : `[Portfolio Contact] ${cleanSubject} — ${name}`;

  const textBody = [
    'New Portfolio Contact Submission',
    '================================',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${number || 'Not provided'}`,
    cleanPurpose ? `Purpose: ${cleanPurpose}` : '',
    `Subject: ${cleanSubject}`,
    `Timestamp: ${timestamp || new Date().toISOString()}`,
    meta.ipAddress ? `IP: ${meta.ipAddress}` : '',
    meta.browser ? `Browser: ${meta.browser} (${meta.device || 'Desktop'})` : '',
    '',
    'Message:',
    message || '(No message)'
  ].filter(Boolean).join('\n');

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:linear-gradient(135deg,#2563eb,#6366f1);padding:20px 24px;color:#ffffff;">
        <h2 style="margin:0;font-size:18px;">New Portfolio Message</h2>
        <p style="margin:4px 0 0;font-size:13px;opacity:0.9;">From ${escapeHtml(name)} (${escapeHtml(email)})</p>
      </div>
      <div style="padding:20px 24px;background:#ffffff;color:#1e293b;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;color:#64748b;width:110px;"><strong>Name</strong></td><td style="padding:6px 0;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;"><strong>Email</strong></td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:6px 0;color:#64748b;"><strong>Phone</strong></td><td style="padding:6px 0;">${escapeHtml(number || 'Not provided')}</td></tr>
          ${cleanPurpose ? `<tr><td style="padding:6px 0;color:#64748b;"><strong>Purpose</strong></td><td style="padding:6px 0;">${escapeHtml(cleanPurpose)}</td></tr>` : ''}
          <tr><td style="padding:6px 0;color:#64748b;"><strong>Subject</strong></td><td style="padding:6px 0;">${escapeHtml(cleanSubject)}</td></tr>
        </table>
        <div style="margin-top:16px;padding:14px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">
          <div style="font-size:12px;font-weight:bold;color:#64748b;margin-bottom:6px;text-transform:uppercase;">Message</div>
          <div style="font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      </div>
    </div>
  `;

  // 1. Optional Resend HTTP API
  const resendKey = process.env.RESEND_API_KEY;
  if (isUsableSecret(resendKey)) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey.trim()}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [targetEmail],
          reply_to: email,
          subject: mailSubject,
          text: textBody,
          html: htmlBody
        })
      });
      if (resp.ok) {
        return { emailSent: true, provider: 'resend', targetEmail };
      }
    } catch (err) {
      console.warn('Resend email notice:', err.message);
    }
  }

  // 2. Gmail SMTP via nodemailer if EMAIL_USER + real EMAIL_PASS are configured
  const emailUser = (process.env.EMAIL_USER || '').trim();
  const emailPass = (process.env.EMAIL_PASS || '').trim();
  if (emailUser.includes('@') && isUsableSecret(emailPass)) {
    try {
      const nodemailer = require('nodemailer');
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: emailUser,
          pass: emailPass
        }
      });

      await transporter.sendMail({
        from: `"Portfolio Contact (${name})" <${emailUser}>`,
        to: targetEmail,
        replyTo: email,
        subject: mailSubject,
        text: textBody,
        html: htmlBody
      });

      return { emailSent: true, provider: 'gmail-smtp', targetEmail };
    } catch (err) {
      console.warn('Gmail SMTP notice:', err.message);
    }
  }

  return { emailSent: false, provider: null, targetEmail };
}

function isEmailDeliveryConfigured() {
  const resendKey = process.env.RESEND_API_KEY;
  if (isUsableSecret(resendKey)) return true;
  const emailUser = (process.env.EMAIL_USER || '').trim();
  const emailPass = (process.env.EMAIL_PASS || '').trim();
  return emailUser.includes('@') && isUsableSecret(emailPass);
}

module.exports = {
  sendContactEmail,
  isEmailDeliveryConfigured
};
