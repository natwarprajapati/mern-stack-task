import "dotenv/config";

import http from "http";
import { loadEnvConfig } from "./config/env.js";
import { closeDatabases, connectDatabases } from "./config/database.js";
import { createApp } from "./app.js";
import { initSocketServer } from "./sockets/socketServer.js";

const bootstrap = async () => {
  const config = loadEnvConfig();

  const app = createApp(config.corsOrigins);
  const httpServer = http.createServer(app);
  initSocketServer(httpServer, config.corsOrigins);

  await connectDatabases(config.mongo);

  httpServer.listen(config.port, () => {
    console.log(`[server] running on http://localhost:${config.port}/api`);
  });

  const shutdown = async (signal) => {
    console.log(`[server] ${signal} received, shutting down...`);
    httpServer.close(async () => {
      await closeDatabases();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
};

bootstrap().catch((err) => {
  console.error("[server] failed to start:", err.message || err);
  process.exit(1);
});
