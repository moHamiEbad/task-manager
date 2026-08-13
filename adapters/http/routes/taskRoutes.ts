import { Router } from "express";
import type { TaskController } from "../controllers/TaskController";

export function createTaskRouter(
    taskController: TaskController,
): Router {
    const router = Router();

    router
        .route("/tasks")
        .get(taskController.list)
        .post(taskController.create);

    return router;
}