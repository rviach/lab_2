// ЛР6, варіант 21: Fastify. Роздає public/, приймає POST /api/contact і зберігає звернення у data/feedback.jsonl
const path = require('node:path');
const { appendFile, mkdir } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const Fastify = require('fastify');
const fastifyStatic = require('@fastify/static');

const HOST = '0.0.0.0';
const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'feedback.jsonl');
const BODY_LIMIT = 10 * 1024; // ~10 КБ

const MAX_LENGTH = { name: 100, email: 254, subject: 150, message: 2000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const app = Fastify({ logger: false, bodyLimit: BODY_LIMIT });
app.register(fastifyStatic, { root: PUBLIC_DIR, prefix: '/' });

// Перевірка на сервері: клієнтську можна обійти.
// Додаткове поле варіанта 21 — rating: ціле число від 1 до 5 (рядок із цифр теж приймаємо)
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

  const raw = typeof body.rating === 'string' && /^\d+$/.test(body.rating.trim())
    ? Number(body.rating.trim())
    : body.rating;
  if (!Number.isInteger(raw) || raw < 1 || raw > 5) {
    return { error: 'Field "rating" must be an integer from 1 to 5.' };
  }
  values.rating = raw;
  return { values };
}

app.post('/api/contact', async (request, reply) => {
  const result = validate(request.body);
  if (result.error) {
    return reply.code(400).send({ ok: false, error: result.error });
  }

  // id і createdAt створює сервер, а не браузер
  const record = { id: randomUUID(), createdAt: new Date().toISOString(), ...result.values };
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(DATA_FILE, JSON.stringify(record) + '\n', 'utf8');
  } catch (err) {
    console.error('Failed to save feedback:', err.code || err.message);
    return reply.code(500).send({ ok: false, error: 'Internal server error.' });
  }
  return reply.code(201).send({ ok: true, message: 'Feedback saved locally.', id: record.id });
});

// Помилки тіла (неправильний JSON, завелике тіло, неправильний Content-Type) для /api/ — без стеку
app.setErrorHandler((err, request, reply) => {
  if (request.url.startsWith('/api/') && err.statusCode && err.statusCode < 500) {
    return reply.code(err.statusCode).send({ ok: false, error: 'Invalid request body.' });
  }
  console.error(err);
  return reply.code(500).send({ ok: false, error: 'Internal server error.' });
});

app.listen({ host: HOST, port: PORT }).then(() => {
  console.log(`Server: http://localhost:${PORT} (LAN: http://<IP>:${PORT})`);
});
