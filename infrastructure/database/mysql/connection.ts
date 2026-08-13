import mysql, { type Connection } from "mysql2/promise";
import { getEnv, getNumberEnv } from "../../config/env";

let connection: Connection | null = null;

export async function getMySqlConnection(): Promise<Connection> {
    if (connection !== null) {
        return connection;
    }

    connection = await mysql.createConnection({
        host: getEnv("DB_HOST"),
        port: getNumberEnv("DB_PORT"),
        database: getEnv("DB_NAME"),
        user: getEnv("DB_USER"),
        password: getEnv("DB_PASSWORD"),
    });

    console.log("Connected to MySQL");

    return connection;
}