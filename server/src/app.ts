import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import { openapiSpec } from "./docs/openapi.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { healthRouter } from "./modules/health/health.routes.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
  app.use(express.json({ limit: "100kb" }));
  app.use(cookieParser());
  app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 1000 }));

  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

  // Feature routers are mounted here as modules are built, e.g.:
  // app.use("/api/v1/auth", authRouter);
  app.use("/api/v1", healthRouter);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
