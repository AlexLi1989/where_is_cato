import { param, body } from "express-validator";

const validateScore = [
  param("stageId").isUUID().withMessage("Stage not found"),
  body("playerName")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 20 })
    .withMessage("Username must be less than 20 characters."),
  body("completionTime")
    .isFloat({ gt: 0 })
    .toFloat()
    .withMessage("Invalid completion time."),
];

export default validateScore;
