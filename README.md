# Brown Bean: сайт кав'ярні (React + Express + SQLite)

Структура:

    brown-bean-app
    ├── client   React-застосунок (Vite)
    ├── server   Express + SQLite, віддає і API, і готову збірку клієнта
    ├── package.json  команди build і start для хостингу
    └── render.yaml   налаштування розгортання на Render

## Локальний запуск (два термінали)

1. server: `npm install`, створіть `.env` за зразком `.env.example`, потім `npm run dev`
2. client: `npm install`, потім `npm run dev`, відкрийте http://localhost:5173

## Запуск як на хостингу (один процес)

У корені проєкту:

    npm run build
    ADMIN_PASSWORD=ваш-пароль npm start      (у PowerShell: $env:ADMIN_PASSWORD="ваш-пароль"; npm start)

Відкрийте http://localhost:3000

## Змінні середовища

- ADMIN_PASSWORD: пароль адміністратора (обов'язково)
- PORT: порт (хостинг задає сам)
- DB_PATH: шлях до файлу бази, якщо підключено постійний диск
