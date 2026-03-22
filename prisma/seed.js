const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const existingUser = await prisma.user.findUnique({
    where: { login: 'admin' },
  });

  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const user = await prisma.user.create({
      data: {
        login: 'admin',
        password: hashedPassword,
      },
    });
    console.log(`Seed user created: login=${user.login}, password=admin123`);
  } else {
    console.log('Seed user already exists: login=admin, password=admin123');
  }

  const ordersCount = await prisma.order.count();
  if (ordersCount === 0) {
    await prisma.order.createMany({
      data: [
        {
          customerName: 'John Doe',
          productName: 'Laptop Pro 15',
          quantity: 1,
          totalPrice: 1299.99,
          status: 'new',
        },
        {
          customerName: 'Jane Smith',
          productName: 'Wireless Mouse',
          quantity: 3,
          totalPrice: 89.97,
          status: 'in_progress',
        },
        {
          customerName: 'Bob Johnson',
          productName: 'Mechanical Keyboard',
          quantity: 2,
          totalPrice: 259.98,
          status: 'completed',
        },
      ],
    });
    console.log('Seed orders created (3 orders)');
  } else {
    console.log(`Orders already exist (${ordersCount} records), skipping`);
  }

  console.log('\nDatabase seeded successfully!');
  console.log('-----------------------------------');
  console.log('Login: admin');
  console.log('Password: admin123');
  console.log('-----------------------------------');
  console.log('POST http://localhost:3000/auth/login');
  console.log('Body: { "login": "admin", "password": "admin123" }');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
