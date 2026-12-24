require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const net = require('net');
const { spawn, execSync } = require('child_process');
const sqlite3 = require('sqlite3').verbose();
const { requireAdmin } = require('./lib/admin-auth');
const { sendContactEmail, isEmailDeliveryConfigured } = require('./lib/contact-mailer');

const app = express();
let aiBackendProcess = null;

function isPortInUse(port) {
  return new Promise((resolve) => {
    const tester = net.createServer();
    tester.once('error', (err) => {
      resolve(err.code === 'EADDRINUSE');
    });
    tester.once('listening', () => {
      tester.close(() => resolve(false));
    });
    tester.listen(port, '0.0.0.0');
  });
}

function stopAIAgentBackend() {
  if (!aiBackendProcess || aiBackendProcess.killed) return;
  const pid = aiBackendProcess.pid;
  aiBackendProcess = null;
  if (!pid) return;
  try {
    if (process.platform === 'win32') {
      execSync(`taskkill /pid ${pid} /T /F`, { stdio: 'ignore' });
    } else {
      process.kill(pid, 'SIGTERM');
    }
  } catch (e) {}
}

async function startAIAgentBackend() {
  const backendDir = path.join(__dirname, 'ai-agent', 'backend');
  if (!fs.existsSync(backendDir)) return null;

  const busy = await isPortInUse(8000);
  if (busy) {
    console.log('ℹ️ AI backend already running on http://localhost:8000 (skipping duplicate startup).');
    return null;
  }

  const pythonExecutable = process.platform === 'win32'
    ? path.join(backendDir, 'venv', 'Scripts', 'python.exe')
    : path.join(backendDir, 'venv', 'bin', 'python');

  const command = fs.existsSync(pythonExecutable) ? pythonExecutable : (process.platform === 'win32' ? 'python' : 'python3');
  const args = ['-m', 'uvicorn', 'main:app', '--host', '0.0.0.0', '--port', '8000'];

  const child = spawn(command, args, {
    cwd: backendDir,
    stdio: 'inherit',
    env: process.env
  });

  aiBackendProcess = child;

  child.on('error', (err) => {
    console.error('Failed to start AI backend:', err.message);
  });

  child.on('exit', () => {
    if (aiBackendProcess === child) {
      aiBackendProcess = null;
    }
  });

  return child;
}

['SIGINT', 'SIGTERM', 'exit'].forEach((signal) => {
  process.on(signal, () => {
    stopAIAgentBackend();
    if (signal !== 'exit') process.exit(0);
  });
});

startAIAgentBackend().catch((err) => {
  console.error('Failed to initialize AI backend:', err.message);
});
// Serve static site files with no-store cache headers for HTML/JS/CSS/JSON
app.use(express.static(__dirname, {
  setHeaders: (res, filePath) => {
    if (/\.(html|js|css|json)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    }
  }
}));
app.use('/public/certificates', express.static(path.join(__dirname, 'certificates')));
app.use(cors());
app.use(express.json({ limit: '6mb' }));

// Handle invalid JSON gracefully without crashing or dumping stack trace
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error('Received invalid JSON payload');
    return res.status(400).send({ error: 'Invalid JSON payload' });
  }
  next(err);
});


// Initialize SQLite3 Database
const dbPath = path.join(__dirname, 'portfolio.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to connect to SQLite database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

// Auto-create the contacts table on startup
function initDb() {
  db.run(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      number TEXT,
      subject TEXT,
      message TEXT,
      timestamp TEXT
    )
  `, (err) => {
    if (err) {
      console.error('Failed to initialize SQLite table:', err);
    } else {
      console.log('SQLite database initialized');
    }
  });
}
initDb();

app.post(['/submit-contact', '/api/contact'], async (req, res) => {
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

    // Capture metadata
    const timestamp = new Date().toISOString();
    const ipAddress = req.headers['x-forwarded-for'] || (req.socket && req.socket.remoteAddress) || 'Unknown';
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const referrer = req.headers['referer'] || req.headers['referrer'] || 'Direct';

    // Parse user agent to extract browser and device info
    let browser = 'Unknown';
    let device = 'Unknown';

    if (userAgent.includes('Chrome')) browser = 'Chrome';
    else if (userAgent.includes('Safari')) browser = 'Safari';
    else if (userAgent.includes('Firefox')) browser = 'Firefox';
    else if (userAgent.includes('Edge')) browser = 'Edge';
    else if (userAgent.includes('Opera')) browser = 'Opera';

    if (userAgent.includes('Mobile')) device = 'Mobile';
    else if (userAgent.includes('Tablet')) device = 'Tablet';
    else if (userAgent.includes('iPad')) device = 'Tablet';
    else device = 'Desktop';

    // Insert into SQLite or fallback to CSV
    await new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO contacts (name, email, number, subject, message, timestamp) VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, number || '', storedSubject, message || '', timestamp],
        function (err) {
          if (err) reject(err);
          else resolve();
        }
      );
    }).catch(dbErr => {
      console.error('Database insert failed, falling back to CSV:', dbErr.message);
      const fs = require('fs');
      const csvLine = `"${name.replace(/"/g, '""')}","${email.replace(/"/g, '""')}","${(number || '').replace(/"/g, '""')}","${storedSubject.replace(/"/g, '""')}","${(message || '').replace(/"/g, '""')}","${timestamp}"\n`;
      fs.appendFileSync(path.join(__dirname, 'contact.csv'), csvLine);
    });


    // Prepare email notification formatting
    const detailedContent = `
╔═══════════════════════════════════════════════════════════════════════════╗
║                    NEW PORTFOLIO CONTACT SUBMISSION                        ║
╚═══════════════════════════════════════════════════════════════════════════╝

📋 VISITOR INFORMATION:
  • Name: ${name}
  • Email: ${email}
  • Phone: ${number || 'Not provided'}

📝 MESSAGE DETAILS:
  • Subject: ${subject || 'No subject'}
  • Message: ${message || 'No message'}

🔍 TECHNICAL INFORMATION:
  • IP Address: ${ipAddress}
  • Browser: ${browser}
  • Device: ${device}
  • User Agent: ${userAgent}
  • Referrer: ${referrer}

⏰ TIMESTAMP:
  • ${timestamp}

═══════════════════════════════════════════════════════════════════════════
`;

    // Send email directly to rathodmilan216@gmail.com when SMTP/Resend credentials are configured
    const mailResult = await sendContactEmail({
      name,
      email,
      number,
      purpose: cleanPurpose,
      subject: cleanSubject,
      message,
      timestamp,
      meta: { ipAddress, browser, device }
    });

    // Send SMS notification via SMS API (using free SMS service)
    const smsMessage = [
      'New Portfolio Contact',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${number || 'Not provided'}`,
      cleanPurpose ? `Purpose: ${cleanPurpose}` : '',
      `Subject: ${cleanSubject || 'No subject'}`,
      `Message: ${message || 'No message'}`
    ].filter(Boolean).join('\n');

    // Send SMS notification via SMS API only when real SMS_API_KEY is configured
    const smsApiKey = (process.env.SMS_API_KEY || '').trim();
    if (smsApiKey && !/your_|placeholder|example|dummy/i.test(smsApiKey)) {
      fetch('https://api.sandbox.africastalking.com/version1/messaging', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          'username': process.env.SMS_USERNAME || 'sandbox',
          'APIkey': smsApiKey,
          'recipients': '+919327599254',
          'message': smsMessage
        })
      }).then(async (response) => {
        if (response.ok) {
          console.log('📱 SMS notification sent to 9327599254');
        }
      }).catch(() => {
        // Silently fail if SMS service is unreachable
      });
    }

    // CallMeBot delivers a complete WhatsApp notification when CALLMEBOT_API_KEY is configured.
    if (process.env.CALLMEBOT_API_KEY) {
      const whatsappMessage = encodeURIComponent(smsMessage);
      fetch(`https://api.callmebot.com/whatsapp.php?phone=919327599254&text=${whatsappMessage}&apikey=${encodeURIComponent(process.env.CALLMEBOT_API_KEY)}`)
        .catch(error => {
          console.error('WhatsApp notification failed:', error.message);
        });
    }

    res.status(200).json({
      success: true,
      message: 'Saved',
      emailSent: Boolean(mailResult && mailResult.emailSent),
      targetEmail: (mailResult && mailResult.targetEmail) || 'rathodmilan216@gmail.com'
    });
  } catch (err) {
    console.error('Unexpected error in /submit-contact', err);
    res.status(500).send('Server error');
  }
});

const adminLoginHandler = require('./api/admin/login');
const adminContentHandler = require('./api/admin/content');
const adminUploadHandler = require('./api/admin/upload');
const publicContentHandler = require('./api/portfolio-content');

app.post('/api/admin/login', adminLoginHandler);
app.get('/api/admin/content', adminContentHandler);
app.put('/api/admin/content', adminContentHandler);
app.post('/api/admin/upload', adminUploadHandler);
app.get('/api/portfolio-content', publicContentHandler);

function requireAuth(req, res, next) {
  return requireAdmin(req, res, next);
}
// Get all contacts from Database
app.get('/api/admin/contacts', requireAuth, (req, res) => {
  db.all('SELECT * FROM contacts ORDER BY id ASC', [], (err, rows) => {
    if (err) {
      console.error('Failed to read contacts DB', err);
      return res.status(500).send('Failed to read contacts');
    }
    const contacts = rows.map(row => ({
      ...row,
      index: row.id
    }));
    res.json(contacts);
  });
});

// Delete specific contact by id (mapped from index)
app.post('/api/admin/contacts/delete', requireAuth, (req, res) => {
  const { index } = req.body;
  if (index === undefined) return res.status(400).send('Index is required');

  db.run('DELETE FROM contacts WHERE id = ?', [index], function (err) {
    if (err) {
      console.error('Failed to delete contact', err);
      return res.status(500).send('Failed to delete');
    }
    res.status(200).send('Deleted successfully');
  });
});

// Clear all contacts
app.post('/api/admin/contacts/clear', requireAuth, (req, res) => {
  db.run('DELETE FROM contacts', [], function (err) {
    if (err) {
      console.error('Failed to clear contacts', err);
      return res.status(500).send('Failed to clear');
    }
    // Also reset auto-increment
    db.run("DELETE FROM sqlite_sequence WHERE name='contacts'", [], () => {
      res.status(200).send('Cleared all contacts');
    });
  });
});

// Health check & contact email capability check
app.get('/health', (req, res) => res.send('OK'));
app.get(['/api/contact/status', '/api/contact'], (req, res) => {
  res.json({
    emailConfigured: isEmailDeliveryConfigured(),
    targetEmail: (process.env.CONTACT_RECIPIENT_EMAIL || process.env.EMAIL_USER || 'rathodmilan216@gmail.com').trim()
  });
});

// API Chat endpoint (mirroring Vercel Serverless Function)
try {
  const chatHandler = require('./api/chat.js');
  app.post('/api/chat', chatHandler);
  app.options('/api/chat', chatHandler);
} catch (err) {
  console.error('Failed to load local chat handler:', err);
}

// Default route: send index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`Contact server listening on http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`⚠️ Port ${port} is already in use. Trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer(DEFAULT_PORT);
