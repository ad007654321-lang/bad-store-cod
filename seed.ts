import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const count = await prisma.product.count();
  if (count > 0) {
    console.log("Products already seeded.");
    return;
  }

  await prisma.product.createMany({
    data: [
      { id: "p1", title: "قهوة يمنية فاخرة 500غ", price: 45 },
      { id: "p2", title: "عسل سدر بلدي 1كغ", price: 120 },
      { id: "p3", title: "تمور خلاص ممتازة 1كغ", price: 30 }
    ]
  });

  console.log("Seeded sample products: p1, p2, p3");
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
