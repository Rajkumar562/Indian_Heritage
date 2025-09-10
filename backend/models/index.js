import prisma from '../config/db.js';
// Initialize database - no need for manual table creation with Prisma
const initializeDatabase = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

// Export models for easy access
const models = {
  User: prisma.user,
  Category: prisma.category,
  Product: prisma.product,
};

module.exports = {
  prisma,
  models,
  initializeDatabase,
};
