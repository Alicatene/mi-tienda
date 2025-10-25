import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function test() {
  try {
    const productos = await prisma.producto.findMany();
    console.log("✅ Conexión exitosa:", productos);
  } catch (error) {
    console.error("❌ Prisma no conecta:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

test();
