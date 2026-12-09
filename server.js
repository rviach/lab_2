// ЛР6: Express-сервер: роздає public/, приймає POST /api/contact і зберігає звернення у data/feedback.jsonl
const path = require('node:path');
const { appendFile, mkdir } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const express = require('express');

const HOST = '0.0.0.0';
const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'feedback.jsonl');

const MAX_LENGTH = { name: 100, email: 254, subject: 150, message: 2000, phone: 20 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Додаткове поле варіанта 1: телефон (необов'язкове), дозволені +, цифри, пробіли, ( ) -
const PHONE_RE = /^\+?[\d\s()-]+$/;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));
app.use(express.static(PUBLIC_DIR));

// Перевірка на сервері: клієнтську можна обійти
function validate(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object.' };
  }
  const values = {};
  for (const key of ['name', 'email', 'subject', 'message']) {
    if (typeof body[key] !== 'string') return { error: `Field "${key}" must be a string.` };
    values[key] = body[key].trim();
    if (!values[key]) return { error: `Field "${key}" is required.` };
    if (values[key].length > MAX_LENGTH[key]) return { error: `Field "${key}" is too long.` };
  }
  if (!EMAIL_RE.test(values.email)) return { error: 'A valid email address is required.' };

  const phone = body.phone ?? '';
  if (typeof phone !== 'string') return { error: 'Field "phone" must be a string.' };
  values.phone = phone.trim();
  if (values.phone && (values.phone.length > MAX_LENGTH.phone || !PHONE_RE.test(values.phone))) {
    return { error: 'A valid phone number is required.' };
  }
  return { values };
}

app.post('/api/contact', async (req, res) => {
  const result = validate(req.body);
  if (result.error) {
    return res.status(400).json({ ok: false, error: result.error });
  }

  // id і createdAt створює сервер, а не браузер
  const record = { id: randomUUID(), createdAt: new Date().toISOString(), ...result.values };
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(DATA_FILE, JSON.stringify(record) + '\n', 'utf8');
  } catch (err) {
    console.error('Failed to save feedback:', err.code || err.message);
    return res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
  return res.status(201).json({ ok: true, message: 'Feedback saved locally.', id: record.id });
});

// Помилки розбору JSON і завеликого тіла для /api/ — 400 або 413, без стеку
app.use((err, req, res, next) => {
  if (req.path.startsWith('/api/') && err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, error: 'Request body is too large.' });
  }
  if (req.path.startsWith('/api/') && err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, error: 'Malformed JSON.' });
  }
  console.error(err);
  return res.status(500).json({ ok: false, error: 'Internal server error.' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server: http://localhost:${PORT} (LAN: http://<IP>:${PORT})`);
});
