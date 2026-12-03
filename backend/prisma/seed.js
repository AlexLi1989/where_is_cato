import prisma from "../src/lib/prisma.js";

const stages = [
  {
    title: "playground",
    difficulty: "Easy",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755559/where_is_cato/easy-playground.png",
    targets: [
      { catType: "Black", minX: 0.08, minY: 0.51, maxX: 0.2, maxY: 0.62 },
      { catType: "Brown", minX: 0.67, minY: 0.34, maxX: 0.72, maxY: 0.49 },
      { catType: "White", minX: 0.85, minY: 0.59, maxX: 0.96, maxY: 0.87 },
    ],
  },
  {
    title: "garden",
    difficulty: "Easy",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755568/where_is_cato/easy-garden.png",
    targets: [
      { catType: "Black", minX: 0.1, minY: 0.44, maxX: 0.16, maxY: 0.57 },
      { catType: "Brown", minX: 0.87, minY: 0.58, maxX: 0.93, maxY: 0.74 },
      { catType: "White", minX: 0.49, minY: 0.51, maxX: 0.57, maxY: 0.67 },
    ],
  },
  {
    title: "front-yard",
    difficulty: "Easy",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755547/where_is_cato/easy-frontyard.png",
    targets: [
      { catType: "Black", minX: 0.22, minY: 0.49, maxX: 0.3, maxY: 0.8 },
      { catType: "Brown", minX: 0.53, minY: 0.31, maxX: 0.59, maxY: 0.48 },
      { catType: "White", minX: 0.88, minY: 0.54, maxX: 0.96, maxY: 0.79 },
    ],
  },
  {
    title: "barn",
    difficulty: "Easy",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755561/where_is_cato/easy-barn.png",
    targets: [
      { catType: "Black", minX: 0.3, minY: 0.53, maxX: 0.4, maxY: 0.75 },
      { catType: "Brown", minX: 0.83, minY: 0.36, maxX: 0.87, maxY: 0.58 },
      { catType: "White", minX: 0.59, minY: 0.46, maxX: 0.68, maxY: 0.65 },
    ],
  },
  {
    title: "back-yard",
    difficulty: "Easy",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755561/where_is_cato/easy-backyard.png",
    targets: [
      { catType: "Black", minX: 0.27, minY: 0.58, maxX: 0.39, maxY: 0.75 },
      { catType: "Brown", minX: 0.83, minY: 0.5, maxX: 0.88, maxY: 0.69 },
      { catType: "White", minX: 0.73, minY: 0.55, maxX: 0.81, maxY: 0.78 },
    ],
  },
  {
    title: "leaves",
    difficulty: "Normal",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755533/where_is_cato/normal-leaves.png",
    targets: [
      { catType: "Black", minX: 0.19, minY: 0.61, maxX: 0.27, maxY: 0.84 },
      { catType: "Brown", minX: 0.75, minY: 0.66, maxX: 0.84, maxY: 0.89 },
      { catType: "White", minX: 0.84, minY: 0.24, maxX: 0.89, maxY: 0.38 },
    ],
  },
  {
    title: "fruit-shop",
    difficulty: "Normal",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755535/where_is_cato/normal-fruitshop.png",
    targets: [
      { catType: "Black", minX: 0.41, minY: 0.51, maxX: 0.46, maxY: 0.59 },
      { catType: "Brown", minX: 0.79, minY: 0.75, maxX: 0.91, maxY: 0.89 },
      { catType: "White", minX: 0.06, minY: 0.61, maxX: 0.12, maxY: 0.81 },
    ],
  },
  {
    title: "fair",
    difficulty: "Normal",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755560/where_is_cato/normal-fair.png",
    targets: [
      { catType: "Black", minX: 0.87, minY: 0.56, maxX: 0.94, maxY: 0.79 },
      { catType: "Brown", minX: 0.16, minY: 0.44, maxX: 0.26, maxY: 0.54 },
      { catType: "White", minX: 0.66, minY: 0.56, maxX: 0.71, maxY: 0.68 },
    ],
  },
  {
    title: "book",
    difficulty: "Normal",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755523/where_is_cato/normal-book.png",
    targets: [
      { catType: "Black", minX: 0.27, minY: 0.61, maxX: 0.31, maxY: 0.8 },
      { catType: "Brown", minX: 0.86, minY: 0.28, maxX: 0.9, maxY: 0.39 },
      { catType: "White", minX: 0.7, minY: 0.67, maxX: 0.77, maxY: 0.79 },
    ],
  },
  {
    title: "beach",
    difficulty: "Normal",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755562/where_is_cato/normal-beach.png",
    targets: [
      { catType: "Black", minX: 0.83, minY: 0.68, maxX: 0.89, maxY: 0.9 },
      { catType: "Brown", minX: 0.08, minY: 0.41, maxX: 0.11, maxY: 0.54 },
      { catType: "White", minX: 0.61, minY: 0.51, maxX: 0.66, maxY: 0.6 },
    ],
  },
  {
    title: "train-station",
    difficulty: "Hard",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755530/where_is_cato/hard-trainstation.png",
    targets: [
      { catType: "Black", minX: 0.08, minY: 0.53, maxX: 0.14, maxY: 0.63 },
      { catType: "Brown", minX: 0.88, minY: 0.69, maxX: 0.94, maxY: 0.84 },
      { catType: "White", minX: 0.37, minY: 0.55, maxX: 0.42, maxY: 0.65 },
    ],
  },
  {
    title: "street",
    difficulty: "Hard",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755574/where_is_cato/hard-street.png",
    targets: [
      { catType: "Black", minX: 0.83, minY: 0.72, maxX: 0.88, maxY: 0.86 },
      { catType: "Brown", minX: 0.06, minY: 0.43, maxX: 0.1, maxY: 0.56 },
      { catType: "White", minX: 0.85, minY: 0.41, maxX: 0.94, maxY: 0.5 },
    ],
  },
  {
    title: "book-street",
    difficulty: "Hard",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795755529/where_is_cato/hard-bookstreet.png",
    targets: [
      { catType: "Black", minX: 0.06, minY: 0.22, maxX: 0.13, maxY: 0.31 },
      { catType: "Brown", minX: 0.76, minY: 0.75, maxX: 0.81, maxY: 0.88 },
      { catType: "White", minX: 0.9, minY: 0.51, maxX: 0.96, maxY: 0.6 },
    ],
  },
  {
    title: "winter",
    difficulty: "Hard",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795764859/where_is_cato/hard-winter.png",
    targets: [
      { catType: "Black", minX: 0.72, minY: 0.72, maxX: 0.76, maxY: 0.81 },
      { catType: "Brown", minX: 0.83, minY: 0.76, maxX: 0.87, maxY: 0.86 },
      { catType: "White", minX: 0.97, minY: 0.71, maxX: 1.0, maxY: 0.8 },
    ],
  },
  {
    title: "market",
    difficulty: "Hard",
    imageUrl:
      "https://res.cloudinary.com/diksoiqmo/image/upload/v1795764856/where_is_cato/hard-market.png",
    targets: [
      { catType: "Black", minX: 0.55, minY: 0.66, maxX: 0.61, maxY: 0.73 },
      { catType: "Brown", minX: 0.95, minY: 0.71, maxX: 1.0, maxY: 0.8 },
      { catType: "White", minX: 0.17, minY: 0.76, maxX: 0.22, maxY: 0.84 },
    ],
  },
];

async function main() {
  await prisma.$transaction(
    async (tx) => {
      await tx.stage.deleteMany();

      for (const { targets, ...stageData } of stages) {
        const stage = await tx.stage.create({ data: stageData });
        await tx.target.createMany({
          data: targets.map((target) => ({ ...target, stageId: stage.id })),
        });
      }
    },
    {
      maxWait: 10_000,
      timeout: 60_000,
    },
  );

  console.log(
    `Seeded ${stages.length} stages and ${stages.length * 3} targets.`,
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })

  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
