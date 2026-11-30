import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

//routers
import stageRouter from "./src/routes/stage.route.js";

//middleware
import notFoundHandler from "./src/middlewares/notFoundHandler.js";
import errorHandler from "./src/middlewares/errorHandler.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("trust proxy", 1); //for deployment

//cors config
const corsOptions = {
  origin: [process.env.VIEW_CLIENT_URL || "http://localhost:5173"].filter(
    Boolean,
  ), // filter boolean in case missing url
  methods: ["GET", "POST", "PUT", "DELETE"],
};
app.use(cors(corsOptions));

//routes
app.use("/api/stages", stageRouter);

//404 route
app.use(notFoundHandler);

//error route
app.use(errorHandler);

export default app;
