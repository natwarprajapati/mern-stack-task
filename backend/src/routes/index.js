import { Router } from "express";
import { adminRoutes } from "./admin.routes.js";
import { clientRoutes } from "./client.routes.js";

export const apiRoutes = Router();

apiRoutes.get("/", (_req, res) => {
  res.json({
    ok: true,
    timestamp: new Date().toISOString(),
    message: "API is running",
  });
});

apiRoutes.use("/admin", adminRoutes);
apiRoutes.use("/client", clientRoutes);
