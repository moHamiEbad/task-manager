import { InvalidTaskError } from "../errors/InvalidTaskError";
import type { TaskId, UserId } from "../types/identifiers";


export type CreateTaskProps = {
    title: string;
    description?: string | null;
    userId: UserId;
};

export type RestoreTaskProps = {
    id: TaskId;
    title: string;
    description: string | null;
    isCompleted: boolean;
    userId: UserId;
    createdAt: Date;
    updatedAt: Date;
};

export class Task {
    private constructor(
        public readonly id: TaskId | null,
        public readonly userId: UserId,
        private _title: string,
        private _description: string | null,
        private _isCompleted: boolean,
        public readonly createdAt: Date | null,
        public readonly updatedAt: Date | null,
    ) {}

    public static create(props: CreateTaskProps): Task {
        Task.validateTitle(props.title);
        Task.validateUserId(props.userId);

        return new Task(
            null,
            props.userId,
            props.title,
            props.description ?? null,
            false,
            null,
            null,
        );
    }

    public static restore(props: RestoreTaskProps): Task {
        return new Task(
            props.id,
            props.userId,
            props.title,
            props.description,
            props.isCompleted,
            props.createdAt,
            props.updatedAt,
        );
    }

    public get title(): string {
        return this._title;
    }

    public get description(): string | null {
        return this._description;
    }

    public get isCompleted(): boolean {
        return this._isCompleted;
    }

    private static validateTitle(title: string): void {
        if (title.length === 0) {
            throw new InvalidTaskError("Task title is required");
        }
    }

    private static validateUserId(userId: UserId): void {
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new InvalidTaskError("Invalid user id");
        }
    }
}