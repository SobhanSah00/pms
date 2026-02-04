import express from "express";
import { config } from "./config/envConfig.js";
import { getDB } from "./database/Db.js";
import { logger } from "./config/logger.config.js";
// import { errorHandler } from "./middleware/errorHandler";
import {initializeDatabase} from "./database/Migrate.js"
import authRoutes from "./routes/auth.routes.js";
// import userRoutes from "./routes/users";
// import projectRoutes from "./routes/projects";
// import projectMemberRoutes from "./routes/projectMembers";

const app = express();

app.use(express.json());

app.use((req, _res, next) => {
  logger.debug(`${req.method} ${req.path}`);
  next();
});

app.use("/api/v1/auth", authRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/projects", projectRoutes);
// app.use("/api/projects/:projectId/members", projectMemberRoutes);

// app.use((err, req, res, next) => {
//   errorHandler(err, req, res, next);
// });

initializeDatabase();

app.listen(config.port, () => {
  logger.info(`Server running on port ${config.port}`);
});

export default app;