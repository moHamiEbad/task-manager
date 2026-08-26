import type {UserRepository} from "../../application/ports/UserRepository"
import { User } from "../../domain/entities/User";
import type { UserId } from "../../domain/types/identifiers";

import type { ResultSetHeader, RowDataPacket,} from "mysql2/promise";
import { getMySqlConnection } from "../../infrastructure/database/mysql/connection";


interface UserRow extends RowDataPacket {
    id: UserId;
    username: string;
    email: string;
    password_hash: string;
    created_at: Date;
    updated_at: Date;
}

export class MySqlUserRepository implements UserRepository {

    public async save(user: User): Promise<User> {
        const db = await getMySqlConnection();

        const insertSqlQuery = `INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)`;

        const [result] = await db.execute<ResultSetHeader>(
            insertSqlQuery,
            [
                user.username,
                user.email,
                user.passwordHash,
            ],
        );

        const selectSqlQuery = `
            SELECT 
                id, username, email, password_hash, created_at, updated_at
            FROM users
            WHERE id = ?`;

        const [rows] = await db.execute<UserRow[]>(
            selectSqlQuery,
            [result.insertId],
        );        

        const row = rows[0];

        if (row === undefined) {
            throw new Error(
                `Could not retrieve inserted user with id ${result.insertId}`,
            );
        }

        return MySqlUserRepository.toDomain(row);
    }
    
    public async findByUsername(username: string): Promise<User | null> {
        const db = await getMySqlConnection();

        const selectSqlQuery = `
            SELECT id, username, email, password_hash, created_at, updated_at
            FROM users
            WHERE username = ?
        `;

        const [rows] = await db.execute<UserRow[]>(
            selectSqlQuery,
            [username],
        );   

        const row = rows[0];

        if (row === undefined) {
            return null;
        }

        return MySqlUserRepository.toDomain(row);
    }
    
    public async findByEmail(email: string): Promise<User | null> {
        const db = await getMySqlConnection();

        const selectSqlQuery = `
            SELECT id, username, email, password_hash, created_at, updated_at
            FROM users
            WHERE email = ?
        `;

        const [rows] = await db.execute<UserRow[]>(
            selectSqlQuery,
            [email],
        );   

        const row = rows[0];

        if (row === undefined) {
            return null;
        }

        return MySqlUserRepository.toDomain(row);
    }

    private static toDomain(row: UserRow): User {
        return User.restore({
            id: row.id,
            username: row.username,
            email: row.email,
            passwordHash: row.password_hash,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
        });
    }
}