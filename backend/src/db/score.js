import prisma from "../lib/prisma.js";

async function recordScore({
  playerName = "Anonymous",
  completionTime,
  stageId,
}) {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.score.create({ data: { playerName, completionTime, stageId } });

      const oldScores = await tx.score.findMany({
        where: { stageId },
        orderBy: { completionTime: "asc" },
        select: { id: true },
      });
      if (oldScores.length > 10) {
        const idsToDelete = oldScores.slice(10).map((score) => score.id); //get all id of records behind index 9
        await tx.score.deleteMany({
          where: { id: { in: idsToDelete } },
        });
      }
    });
    return await prisma.score.findMany({
      where: { stageId },
      orderBy: { completionTime: "asc" },
    });
  } catch (error) {
    console.error("Failed to get high scores: ", error);
    throw error;
  }
}

export { recordScore };
