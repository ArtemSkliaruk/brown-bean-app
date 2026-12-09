// ===== Brown Bean: сервер (Express + SQLite) =====
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';
import { validateDrink, validateBooking } from './validate.js';
import { createRateLimiter, createAdminAuth } from './security.js';
try {
  process.loadEnvFile();
} catch {

}

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  console.warn('УВАГА: змінну ADMIN_PASSWORD не задано, адмін-функції недоступні');
}

const auth = createAdminAuth(ADMIN_PASSWORD);

// Хостинг стоїть за проксі, тому довіряємо йому щодо IP-адреси клієнта
app.set('trust proxy', 1);

// Прості захисні заголовки
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  next();
});

app.use(express.json({ limit: '10kb' }));

// Готова збірка React-застосунку
app.use(express.static(path.join(__dirname, '../client/dist')));

// Не більше 5 заявок на бронювання за 10 хвилин з однієї адреси
const bookingLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: 'Забагато заявок. Спробуйте пізніше'
});

// ----- Службові -----
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Перевірка пароля адміністратора
app.post('/api/login', (req, res) => {
  const result = auth.check(req.body && req.body.password, req.ip);

  if (result === 'blocked') {
    return res.status(429).json({ error: 'Забагато невдалих спроб. Спробуйте пізніше' });
  }

  if (result === 'wrong') {
    return res.status(401).json({ error: 'Невірний пароль адміністратора' });
  }

  res.json({ ok: true });
});

// ----- Напої -----
app.get('/api/items', (req, res) => {
  res.json(db.prepare('SELECT * FROM items').all());
});

// Пошук за частиною назви: запит параметризований, тому SQL-ін'єкція неможлива
app.get('/api/search', (req, res) => {
  const q = String(req.query.q || '');
  const items = db
    .prepare('SELECT * FROM items WHERE name LIKE ?')
    .all('%' + q + '%');
  res.json(items);
});

// Додавати й видаляти напої може лише адміністратор
app.post('/api/items', auth.requireAdmin, (req, res) => {
  const checked = validateDrink(req.body);

  if (checked.error) {
    return res.status(400).json({ error: checked.error });
  }

  const d = checked.value;

  const result = db.prepare(`
    INSERT INTO items (name, category, volume, price, date, image, description, available)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(d.name, d.category, d.volume, d.price, d.date, d.image, d.description, d.available);

  const created = db
    .prepare('SELECT * FROM items WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json(created);
});

app.delete('/api/items/:id', auth.requireAdmin, (req, res) => {
  const result = db
    .prepare('DELETE FROM items WHERE id = ?')
    .run(Number(req.params.id));

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Запис не знайдено' });
  }

  res.json({ ok: true });
});

// ----- Бронювання -----
// Залишити заявку може будь-хто
app.post('/api/bookings', bookingLimiter, (req, res) => {
  const checked = validateBooking(req.body);

  if (checked.error) {
    return res.status(400).json({ error: checked.error });
  }

  const b = checked.value;

  const result = db.prepare(`
    INSERT INTO bookings (name, phone, date, guests, kind)
    VALUES (?, ?, ?, ?, ?)
  `).run(b.name, b.phone, b.date, b.guests, b.kind);

  const created = db
    .prepare('SELECT * FROM bookings WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json(created);
});

// Переглядати й видаляти заявки може лише адміністратор
app.get('/api/bookings', auth.requireAdmin, (req, res) => {
  res.json(db.prepare('SELECT * FROM bookings ORDER BY id DESC').all());
});

app.delete('/api/bookings/:id', auth.requireAdmin, (req, res) => {
  const result = db
    .prepare('DELETE FROM bookings WHERE id = ?')
    .run(Number(req.params.id));

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Заявку не знайдено' });
  }

  res.json({ ok: true });
});

// Некоректний JSON у тілі запиту
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некоректний JSON' });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Запит завеликий' });
  }
  console.error(err);
  res.status(500).json({ error: 'Помилка сервера' });
});

app.listen(PORT, () => {
  console.log('Сервер працює на порту ' + PORT);
});
