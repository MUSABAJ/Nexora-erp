import { Router } from "express";
import { ok } from "../../utils/response.js";

export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  ok(res, { status: "ok", service: "nexora-api", time: new Date().toISOString() });
});
