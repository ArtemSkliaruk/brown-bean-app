// Підключення SQLite і створення таблиць
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Шлях до файлу бази: змінна DB_PATH (для диска на хостингу) або data.db поруч із кодом
const dbPath = process.env.DB_PATH || path.join(__dirname, 'data.db');

const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    volume INTEGER,
    price REAL,
    date TEXT,
    image TEXT,
    description TEXT,
    available INTEGER
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    date TEXT NOT NULL,
    guests INTEGER NOT NULL,
    kind TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Початкові напої додаємо лише в порожню таблицю
const count = db.prepare('SELECT COUNT(*) AS n FROM items').get().n;

if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO items (name, category, volume, price, date, image, description, available)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insert.run('Caramel Kiss', 'Десертна кава', 400, 65, '2026-09-01', '', 'Кава з карамеллю, яка робить життя солодшим', 1);
  insert.run('Tiramisu Dream', 'Десертна кава', 400, 80, '2026-09-01', '', 'Кава-десерт, що нагадує шматочок улюбленого тірамісу', 1);
  insert.run('Oreo Crush', 'Десертна кава', 400, 75, '2026-09-01', '', 'Кава з Oreo, де печиво зустрічає вершки', 1);
  insert.run('Американо', 'Класична кава', 250, 45, '2026-09-01', '', 'Класичний чорний напій', 1);
  insert.run('Лате', 'Класична кава', 300, 55, '2026-09-01', '', 'Ніжна кава з молоком', 0);
}

export default db;
