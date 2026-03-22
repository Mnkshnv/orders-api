require('dotenv').config();

const express = require('express');
const { PrismaClient } = require('@prisma/client');

const authRoutes = require('./src/routes/auth.routes');
const ordersRoutes = require('./src/routes/orders.routes');
const errorHandler = require('./src/middleware/errorHandler.middleware');
const notFound = require('./src/middleware/notFound.middleware');

const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, _res, next) => {
  req.prisma = prisma;
  next();
});

app.use('/auth', authRoutes);
app.use('/orders', ordersRoutes);

app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await prisma.$connect();
    console.log('PostgreSQL connected via Prisma');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`\nAvailable endpoints:`);
      console.log(`  POST   http://localhost:${PORT}/auth/login`);
      console.log(`  POST   http://localhost:${PORT}/auth/logout`);
      console.log(`  GET    http://localhost:${PORT}/orders`);
      console.log(`  GET    http://localhost:${PORT}/orders/:id`);
      console.log(`  POST   http://localhost:${PORT}/orders`);
      console.log(`  PUT    http://localhost:${PORT}/orders/:id`);
      console.log(`  PATCH  http://localhost:${PORT}/orders/:id`);
      console.log(`  DELETE http://localhost:${PORT}/orders/:id`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

start();

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  console.log('\nServer stopped, database disconnected');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
