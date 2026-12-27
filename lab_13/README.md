# Акустична варта

Костюк Артем, КН-42. Лабораторна робота №13 з вебпрограмування.

Використав заготовку з методичних вказівок. В обох частинах додав package-lock.json. У папці backend залишено окремий сервер саме для версії №13. Для публікації клієнта також підходить сервер із lab_12, оскільки форма виконує PATCH.

[Звіт і результати перевірок](report.md)

## Запуск локально

Потрібні Node.js 24 або сумісна версія 22, npm, дозволений поточний IP та користувач MongoDB Atlas із правом readWrite лише на навчальну базу.

1. У першому терміналі перейдіть до `backend`, виконайте `npm ci`, `npm test` і `cp .env.example .env`.
2. Внесіть свій MONGODB_URI у локальний .env. Залиште MONGODB_DB=acoustic_guard та CORS_ORIGIN=http://localhost:4200. SEED_ON_START=true додає 30 вигаданих датчиків до порожньої колекції.
3. Запустіть `npm start` і перевірте http://localhost:3000/health.
4. У другому терміналі з папки `frontend` виконайте `npm ci`, потім `npm start`. Відкрийте http://localhost:4200/sensors.
5. Для статичної версії вкажіть у src/environments/environment.ts HTTPS-адресу опублікованого API із закінченням /api/sensors та виконайте `npm run build`. Результат зберігається у dist/acoustic-watch/browser.

## Render

- Web Service у lab_12 або lab_13/backend запускається через npm ci --omit=dev та npm start. Для перевірки доступності використовується /health.
- Для Static Site корінь має бути lab_13/frontend. Команда збірки `npm ci --include=dev && npm run build`, папка публікації `dist/acoustic-watch/browser`.
- Для /sensors потрібне правило Rewrite з /* на /index.html.
- До CORS_ORIGIN на сервері додається точний origin сайту без /sensors і кінцевого слеша. У Atlas допускаються вихідні IP сервісу.

Дані в навчальній базі синтетичні. У публічного API немає авторизації, тому реальні показники та дані про людей тут не зберігаються. Після завершення демонстрації сервіс слід зупинити.
