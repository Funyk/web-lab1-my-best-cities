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

## Лабораторна №11. REST API

Продовження того самого проєкту. Файл src/app.js реєструє маршрути та обробники помилок. У src/routes/sensors.routes.js винесено GET, POST, PUT, DELETE і перевірку полів. Після перезапуску знову доступні п’ять початкових датчиків.

- GET /api/sensors?district=Галицький&status=active поєднує обидві умови.
- GET /api/sensors/stats повертає total, active, inactive, averageNoiseLevel.
- POST /api/sensors створює датчик з новим id.
- PUT /api/sensors/:id замінює всі чотири змінні поля.
- DELETE /api/sensors/:id видаляє один запис.

Відкрийте sensors.postman_collection.json у Postman і задайте baseUrl без кінцевого слеша. На щойно запущеному сервері колекція перевіряє 19 запитів. Видаляється лише той запис, для якого з відповіді POST отримано newId. Локальний запуск через Postman CLI:

```sh
postman collection run sensors.postman_collection.json
```
