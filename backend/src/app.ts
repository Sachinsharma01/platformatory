import logger from "./config/logger";
import { connectToDatabase } from "./config/prisma";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { errorHandler } from "./utils/error";
import router from "./routes";
import dotenv from "dotenv";


dotenv.config();

const PORT = process.env.PORT || 3000;

const app: express.Application = express();
const corsOptions = {
  origin: "*",
  optionsSuccessStatus: 200,
  allowedHeaders: ["Content-Type", "Authorization"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
};

app.use(cors(corsOptions));
app.use(express.json());

//? health route
app.use("/health", (req, res) => {
  res.status(200).json({ message: "The server is running", health: "OK" });
});

app.use("/api", router);
app.use(errorHandler);

app.use((req: Request, res: Response, next: NextFunction) => {
  const startTime = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startTime;
    const message = `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;

    if (res.statusCode >= 500) {
      logger.error(message);
    } else if (res.statusCode >= 400) {
      logger.warn(message);
    } else {
      logger.info(message);
    }
  });

  next();
});

connectToDatabase()
  .then(() => {
    logger.info("Database connect successfully!!!");

    app.listen(PORT, () => {
      logger.info(`Server Running on ${PORT}`);
    });
  })
  .catch((error) => {
    logger.error("Error connecting to database", error);
  });
