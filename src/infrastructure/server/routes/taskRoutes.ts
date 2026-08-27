import { Router } from "express";
import type { TaskController } from "../../../adapters/http/controllers/TaskController";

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