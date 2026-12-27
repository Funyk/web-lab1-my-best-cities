# Акустична варта · лабораторна №10

Костюк Артем, КН-42

У папці acoustic-watch-server виконати `npm ci`, потім `npm run dev` або `npm start`. Без змінної PORT сервер слухає порт 3000.

| GET | Відповідь |
| --- | --- |
| / | Чи запущено сервер |
| /api/sensors | П’ять датчиків із пам’яті |
| /api/sensors/1 | Один датчик, повідомлення з кодом 404 за відсутності |
| /api/sensors/active | Тільки активні датчики |
| /api/sensors/district/Сихівський | Датчики вказаного району |

Render Web Service: гілка main, корінь acoustic-watch-server, команди npm install та npm start, план Free. Не задавайте PORT вручну.
