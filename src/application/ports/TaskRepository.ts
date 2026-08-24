import type { Task } from "../../domain/entities/Task";
import type { UserId } from "../../domain/types/identifiers";

export interface TaskRepository {
    save(task: Task): Promise<Task>;

    findByUserId(userId: UserId): Promise<Task[]>;
}