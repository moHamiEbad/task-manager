import express from "express";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler";
import requireAuth from "./middleware/requireAuth";
import pageNotFoundHandler from "./middleware/pageNotFoundHandler";

import authRoutes from "./routes/auth";
import tasksRoutes from "./routes/tasks";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/", authRoutes);
app.use("/users", requireAuth, tasksRoutes);

app.use(pageNotFoundHandler);
app.use(errorHandler);

export default app;