import type { ResultSetHeader, RowDataPacket, } from "mysql2/promise";

import { Task } from "../../domain/entities/Task";
import type { UserId, TaskId } from "../../domain/types/identifiers";
import type { TaskRepository } from "../../application/ports/TaskRepository";

import { getMySqlConnection } from "../../infrastructure/database/mysql/connection";

interface TaskRow extends RowDataPacket {
    id: TaskId;
    title: string;
    description: string | null;
    is_completed: number;
    created_at: Date;
    updated_at: Date;
    user_id: number;
}

export class MySqlTaskRepository implements TaskRepository {
    
    public async save(task: Task): Promise<Task> {
        const db = await getMySqlConnection();

        const insertSql = `
            INSERT INTO tasks (
                title,
                description,
                is_completed,
                user_id
            )
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await db.execute<ResultSetHeader>(
            insertSql,
            [
                task.title,
                task.description,
                task.isCompleted,
                task.userId,
            ],
        );

        const selectSql = `
            SELECT
                id,
                title,
                description,
                is_completed,
                created_at,
                updated_at,
                user_id
            FROM tasks
            WHERE id = ?
        `;

        const [rows] = await db.execute<TaskRow[]>(
            selectSql,
            [result.insertId],
        );

        const row = rows[0];

        if (row === undefined) {
            throw new Error(
                `Could not retrieve inserted task with id ${result.insertId}`,
            );
        }

        return MySqlTaskRepository.toDomain(row);
    }

    public async findByUserId(userId: UserId): Promise<Task[]> {
        const db = await getMySqlConnection();

        const sql = `
            SELECT
                id,
                title,
                description,
                is_completed,
                created_at,
                updated_at,
                user_id
            FROM tasks
            WHERE user_id = ?
        `;

        const [rows] = await db.execute<TaskRow[]>(
            sql,
            [userId],
        );

        return rows.map((row) =>
            MySqlTaskRepository.toDomain(row)
        );
    }

    private static toDomain(row: TaskRow): Task {
        return Task.restore({
            id: row.id,
            title: row.title,
            description: row.description,
            isCompleted: row.is_completed === 1,
            userId: row.user_id,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
        });
    }
}