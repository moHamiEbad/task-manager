import type {
    NextFunction,
    Request,
    Response,
} from "express";

import type { Task } from "../../../domain/entities/Task";
import { InvalidTaskError } from "../../../domain/errors/InvalidTaskError";
import type { UserId } from "../../../domain/types/identifiers";

import type { CreateTask } from "../../../application/use-cases/tasks/CreateTask";
import type { GetUserTasks } from "../../../application/use-cases/tasks/GetUserTasks";

import { HttpError } from "../errors/HttpError";

export class TaskController {
    public constructor(
        private readonly createTask: CreateTask,
        private readonly getUserTasks: GetUserTasks,
    ) {}

    public create = async (
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> => {
        try {
            const userId = TaskController.getUserId(req);

            const task = await this.createTask.execute({
                title: req.body.title,
                description: req.body.description ?? null,
                userId,
            });

            if (task.id === null) {
                throw new Error(
                    "Persisted task does not have an id",
                );
            }

            res.status(201).json({
                status: "ok",
                message: `Task ID: ${task.id}`,
            });
        } catch (error: unknown) {
            if (error instanceof InvalidTaskError) {
                next(new HttpError(error.message, 400));
                return;
            }

            next(error);
        }
    };

    public list = async (
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> => {
        try {
            const userId = TaskController.getUserId(req);

            const tasks = await this.getUserTasks.execute({
                userId,
            });

            res.status(200).json({
                status: "ok",
                message: {
                    tasks: tasks.map(TaskController.toHttpResponse),
                },
            });
        } catch (error: unknown) {
            if (error instanceof InvalidTaskError) {
                next(new HttpError(error.message, 400));
                return;
            }

            next(error);
        }
    };

    private static getUserId(req: Request): UserId {
        // TODO $ IMPORTANT SYNTAX: Just for the following line, we had to do "Type declaration merging" (add a new parameter to req which is user) and created the `epress.d.ts` file.
        // But I don't get why it is a bad idea to put user inside the body of reqest which is possible, but GBT says that it is very unsafe.
        const userId = req.user?.id;

        if (userId === undefined) {
            throw new Error(
                "Authenticated request is missing user information",
            );
        }

        return userId;
    }

    private static toHttpResponse(task: Task) {
        return {
            id: task.id,
            title: task.title,
            description: task.description,
            is_completed: task.isCompleted ? 1 : 0,
            user_id: task.userId,
            created_at: task.createdAt,
            updated_at: task.updatedAt,
        };
    }
}