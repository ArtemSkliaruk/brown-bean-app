// Пароль адміністратора та обмеження кількості запитів
import crypto from 'crypto';

// Обмежувач: не більше max запитів за windowMs з однієї адреси
export function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map();

  // Періодично очищуємо таблицю, щоб вона не росла безкінечно
  setInterval(() => hits.clear(), windowMs).unref();

  return function limiter(req, res, next) {
    const now = Date.now();
    const recent = (hits.get(req.ip) || []).filter(time => now - time < windowMs);

    if (recent.length >= max) {
      return res.status(429).json({ error: message });
    }

    recent.push(now);
    hits.set(req.ip, recent);
    next();
  };
}

// Перевірка пароля адміністратора (пароль береться зі змінної середовища)
export function createAdminAuth(adminPassword) {
  const WINDOW_MS = 15 * 60 * 1000;
  const MAX_FAILS = 10;
  const failures = new Map();

  // Порівнюємо хеші сталого розміру, щоб не видавати довжину пароля за часом відповіді
  function passwordMatches(given) {
    if (!adminPassword || typeof given !== 'string') {
      return false;
    }

    const a = crypto.createHash('sha256').update(given).digest();
    const b = crypto.createHash('sha256').update(adminPassword).digest();
    return crypto.timingSafeEqual(a, b);
  }

  // Результат: 'ok', 'wrong' (невірний пароль) або 'blocked' (забагато спроб)
  function check(password, ip) {
    const now = Date.now();
    const recent = (failures.get(ip) || []).filter(time => now - time < WINDOW_MS);

    if (recent.length >= MAX_FAILS) {
      failures.set(ip, recent);
      return 'blocked';
    }

    if (passwordMatches(password)) {
      return 'ok';
    }

    recent.push(now);
    failures.set(ip, recent);
    return 'wrong';
  }

  function requireAdmin(req, res, next) {
    const result = check(req.get('x-admin-password'), req.ip);

    if (result === 'blocked') {
      return res.status(429).json({ error: 'Забагато невдалих спроб. Спробуйте пізніше' });
    }

    if (result === 'wrong') {
      return res.status(401).json({ error: 'Невірний пароль адміністратора' });
    }

    next();
  }

  return { check, requireAdmin };
}
