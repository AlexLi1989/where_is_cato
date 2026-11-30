import prisma from "../lib/prisma.js";

async function getStage({ difficulty }) {
  try {
    const stages = await prisma.stage.findMany({
      where: { difficulty },
      include: {
        targets: true,
        scores: { orderBy: { completionTime: "asc" }, take: 10 }, //only get highest top 10 score
      },
    });
    if (stages.length > 0) {
      const randomIndex = Math.floor(Math.random() * stages.length);
      return stages[randomIndex];
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch stage: ");
    throw error;
  }
}

async function findStage({ stageId }) {
  try {
    const stage = await prisma.stage.findUnique({
      where: { id: stageId },
      include: {
        targets: true,
        scores: { orderBy: { completionTime: "asc" }, take: 10 }, //only get highest top 10 score
      },
    });
    return stage;
  } catch (error) {
    console.error("Failed to fetch stage: ");
    throw error;
  }
}

export { getStage, findStage };
