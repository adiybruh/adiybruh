import prisma from './client';
import logger from '../logger';

async function main() {
  logger.info('Seeding database...');

  const healthCheck = await prisma.healthCheck.create({
    data: {
      status: 'ok',
    },
  });

  logger.info('Database seeded successfully:', healthCheck);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    logger.error('Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
