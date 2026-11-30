import { Router } from "express";
const stageRouter = Router();
import stageController from "../controllers/stage.controller.js";
import validateScore from "../validators/validateScore.js";
import handleValidationErrors from "../middlewares/handleValidationErrors.js";

stageRouter.get("/", stageController.randomStageGet);
stageRouter.get("/:stageId", stageController.targetStageGet);
stageRouter.post(
  "/:stageId/scores",
  validateScore,
  handleValidationErrors,
  stageController.playerScorePost,
);

export default stageRouter;
