Название проекта – Orders API.

Описание предметной области:
Разрабатываемое приложение представляет собой backend-сервис для обработки заказов.
Система позволяет:
- создавать заказы
- просматривать список заказов
- редактировать и удалять заказы
- управлять статусами заказов
Также реализована система авторизации пользователей с использованием JWT-токенов, обеспечивающая защиту API.

Стек технологий:
Node.js – серверная среда выполнения JavaScript.
Express –фреймворк для маршрутизации и обработки HTTP-запросов.
PostgreSQL 17 – реляционная база данных для хранения данных.
Prisma ORM – инструмент для работы с БД.
JWT (jsonwebtoken) – создание и проверка токенов аутентификации.
bcrypt – безопасное хеширование паролей.

Как запустить проект:
npm install
npx prisma migrate dev --name init
node prisma/seed.js
npm run dev

Описание маршрутов API:
Авторизация:
- POST /auth/login
- POST /auth/logout
Заказы:
- GET /orders
- GET /orders/:id
- POST /orders
- PUT /orders/:id
- PATCH /orders/:id
- DELETE /orders/:id

Примеры запросов:
- login: {"login": "admin", "password": "admin123"}
- создание заказов: {"id": 1, "customerName": "Ivan", 
"productName": "Table", "quantity": 2, "totalPrice": 5000, "status": "new"}

Примеры ошибок:
- 401: {"status": 401, "message": "Unauthorized"}
- 422: {"status": 422, "message": "Unprocessable Entity"}
- 404: {"status": 404, "message": "Not Found"}

Примеры ответов: 
{
  "id": 1,
  "customerName": "Ivan",
  "productName": "Table",
  "quantity": 2,
  "totalPrice": 5000,
  "status": "new"
}

Структура проекта:
orders-api/
├── index.js                          ← точка входа
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── prisma/
│   ├── schema.prisma                 ← модели User + Order + enum
│   └── seed.js                       ← seed: admin/admin123 + 3 заказа
└── src/
    ├── controllers/
    │   ├── auth.controller.js        ← login / logout
    │   └── orders.controller.js     ← все CRUD
    ├── middleware/
    │   ├── auth.middleware.js        ← JWT-проверка
    │   ├── errorHandler.middleware.js ← глобальный обработчик ошибок
    │   └── notFound.middleware.js    ← 404 catch-all
    ├── routes/
    │   ├── auth.routes.js            ← /auth/login, /auth/logout
    │   └── orders.routes.js          ← /orders + 405 для лишних методов
    ├── validators/
    │   └── order.validator.js        ← validate create / update / patch
    └── utils/
        ├── jwt.utils.js              ← generateToken / verifyToken
        └── response.utils.js         ← sendError / sendSuccess