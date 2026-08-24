import { Task } from "../../../domain/entities/Task";
import type { UserId } from "../../../domain/types/identifiers";
import type { TaskRepository } from "../../ports/TaskRepository";

export type CreateTaskInput = {
    title: string;
    description?: string | null;
    userId: UserId;
};

export class CreateTask {
    public constructor(
        private readonly taskRepository: TaskRepository,
    ) {}

    public async execute(input: CreateTaskInput): Promise<Task> {
        const task = Task.create({
            title: input.title,
            description: input.description ?? null,
            userId: input.userId,
        });

        return this.taskRepository.save(task);
    }
}