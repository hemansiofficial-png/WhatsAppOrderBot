import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    // Create a sample restaurant
    const restaurant = await prisma.restaurant.create({
      data: {
        name: 'Pizza Palace',
        email: 'admin@pizzapalace.com',
        passwordHash: '$2a$10$N9qo8ucoIH.wDvq4Wq1Ye', // demo hash
        phone: '+1234567890',
        address: '123 Main St, City, Country',
        plan: 'PRO',
      },
    });

    console.log('✅ Sample restaurant created:', restaurant);

    // Create menu categories
    const pizzaCategory = await prisma.menuCategory.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Pizzas',
        description: 'Our delicious pizzas',
        order: 1,
      },
    });

    const drinksCategory = await prisma.menuCategory.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Drinks',
        description: 'Refreshing beverages',
        order: 2,
      },
    });

    console.log('✅ Categories created');

    // Create menu items
    await prisma.menuItem.createMany({
      data: [
        {
          restaurantId: restaurant.id,
          categoryId: pizzaCategory.id,
          name: 'Margherita Pizza',
          description: 'Classic pizza with tomato, mozzarella, and basil',
          price: 12.99,
          available: true,
        },
        {
          restaurantId: restaurant.id,
          categoryId: pizzaCategory.id,
          name: 'Pepperoni Pizza',
          description: 'Pizza with pepperoni and cheese',
          price: 14.99,
          available: true,
        },
        {
          restaurantId: restaurant.id,
          categoryId: drinksCategory.id,
          name: 'Coca Cola',
          description: '330ml can',
          price: 2.99,
          available: true,
        },
      ],
    });

    console.log('✅ Menu items created');
    console.log('\n✨ Database seeding completed!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
