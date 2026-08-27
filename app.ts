import express from "express";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler";
import requireAuth from "./middleware/requireAuth";
import pageNotFoundHandler from "./middleware/pageNotFoundHandler";

import authRoutes from "./routes/auth";

import { createTaskRouter } from "./src/infrastructure/server/routes/taskRoutes";
import { taskController } from "./src/infrastructure/server/taskDependencies";

const app = express();

app.use(express.json());
app.use(cookieParser());

const taskRoutes = createTaskRouter(taskController);

app.use("/", authRoutes);
app.use("/users", requireAuth, taskRoutes);

app.use(pageNotFoundHandler);
app.use(errorHandler);

export default app;