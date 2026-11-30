import { getStage, findStage } from "../db/stage.js";
import { recordScore } from "../db/score.js";
import { matchedData } from "express-validator";

async function randomStageGet(req, res, next) {
  try {
    const difficulty = req.query.difficulty;
    const difficulties = ["Easy", "Normal", "Hard"];
    if (!difficulties.includes(difficulty)) {
      return res.status(400).json({ success: false, message: "Bad request." });
    }
    const stage = await getStage({ difficulty });
    if (!stage) {
      return res
        .status(404)
        .json({ success: false, message: "Stage not found." });
    }
    return res.status(200).json({ success: true, stage });
  } catch (error) {
    return next(error);
  }
}

async function targetStageGet(req, res, next) {
  try {
    const stageId = req.params.stageId;
    const stage = await findStage({ stageId });
    if (!stage) {
      return res
        .status(404)
        .json({ success: false, message: "Stage not found." });
    }
    return res.status(200).json({ success: true, stage });
  } catch (error) {
    return next(error);
  }
}

async function playerScorePost(req, res, next) {
  try {
    const { playerName, completionTime, stageId } = matchedData(req);
    const newRecords = await recordScore({
      playerName,
      completionTime,
      stageId,
    });
    return res.status(201).json({
      success: true,
      newRecords,
    });
  } catch (error) {
    return next(error);
  }
}

export default { randomStageGet, targetStageGet, playerScorePost };
