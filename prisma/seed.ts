import { PrismaClient } from "@prisma/client";

import { products } from "../src/lib/data";

const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: products,
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
