import type { Task } from "../../../domain/entities/Task";
import type { UserId } from "../../../domain/types/identifiers";
import type { TaskRepository } from "../../ports/TaskRepository";

export type GetUserTasksInput = {
    userId: UserId;
};

export class GetUserTasks {
    public constructor(
        private readonly taskRepository: TaskRepository,
    ) {}

    public async execute(input: GetUserTasksInput): Promise<Task[]> {
        return this.taskRepository.findByUserId(input.userId);
    }
}