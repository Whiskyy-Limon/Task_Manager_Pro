const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const connectDB = async () => {
  const uri = process.env.DATABASE_URL;
  if (!uri) {
    throw new Error("Missing DATABASE_URL in environment");
  }

  await prisma.$connect();
  console.log("MySQL connected");
};

module.exports = { prisma, connectDB };
