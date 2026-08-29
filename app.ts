import express from "express";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler";
import requireAuth from "./middleware/requireAuth";
import pageNotFoundHandler from "./middleware/pageNotFoundHandler";

import { createTaskRouter } from "./src/infrastructure/server/routes/taskRoutes";
import { createAuthRoutes } from "./src/infrastructure/server/routes/authRoutes";
import { taskController } from "./src/infrastructure/server/taskDependencies";
import { authController } from "./src/infrastructure/server/authDependencies";

const app = express();

app.use(express.json());
app.use(cookieParser());

const taskRoutes = createTaskRouter(taskController);
const authRoutes = createAuthRoutes(authController);

app.use("/", authRoutes);
app.use("/users", requireAuth, taskRoutes);

app.use(pageNotFoundHandler);
app.use(errorHandler);

export default app;