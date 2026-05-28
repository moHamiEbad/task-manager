const mysql = require("mysql2/promise");
const AppError = require("../model/AppError");
let connection = null;

async function connectToDatabase() {
    if (connection !== null) {
        return connection;
    }

    connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    });

    console.log("Connected to MySQL");

    return connection;
}

async function closeDatabaseConnection() {
    if (connection !== null) {
        await connection.end();
        connection = null;
        console.log("MySQL connection closed");
    }
}

const allowedTables = {
    users: ["username", "email", "password_hash"],
    tasks: ["title", "description", "is_completed", "user_id"],
};

function handleDatabaseError(err, tableName) {
    if (err.code === "ER_DUP_ENTRY") {
        if (tableName === "users") {
            throw new AppError("Username or email already exists", 409);
        }

        throw new AppError("Duplicate value already exists", 409);
    }

    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        if (tableName === "tasks") {
            throw new AppError("User does not exist", 404);
        }

        throw new AppError("Referenced row does not exist", 400);
    }

    throw err;
}

async function isDatabaseEmpty() {
    const db = await connectToDatabase();

    const [userRows] = await db.execute("SELECT COUNT(*) AS count FROM users");

    const userCount = Number(userRows[0].count);

    return userCount === 0;
}

async function getUserByUsername(username) {
    const db = await connectToDatabase();

    const sql = `
        SELECT id, username, email, password_hash
        FROM users
        WHERE username = ?`;

    const [rows] = await db.execute(sql, [username]);

    if (rows.length === 0) return null;
    else if (rows.length > 1) {
        throw new Error(`Found multiple users for user ${username}`);
    }

    return rows[0];
}


async function getUserById(userID) {
    const db = await connectToDatabase();

    const sql = `
        SELECT id, username, email
        FROM users
        WHERE id = ?
    `;

    const [rows] = await db.execute(sql, [userID]);

    if (rows.length === 0) {
        return null;
    }

    if (rows.length > 1) {
        throw new Error(`Found multiple users with id "${userID}"`);
    }

    return rows[0];
}

async function getTasks(userID) {
    const db = await connectToDatabase();

    const sql = 'SELECT * FROM tasks WHERE user_id = ?';

    const [rows] = await db.execute(sql, [userID]);
    return rows;
}

async function insertIntoTable(tableName, row) {
    const db = await connectToDatabase();

    const allowedColumns = allowedTables[tableName];

    if (!allowedColumns) {
        throw new Error(`Table is not allowed: ${tableName}`);
    }

    const rowColumns = Object.keys(row);

    for (const column of rowColumns) {
        if (!allowedColumns.includes(column)) {
            throw new Error(`Invalid column "${column}" for table "${tableName}"`);
        }
    }

    const columns = rowColumns;

    const placeholders = columns.map(() => "?").join(", ");
    const columnNames = columns.join(", ");
    const values = columns.map((column) => row[column]);

    const insertSqlQuery = `
        INSERT INTO ${tableName} (${columnNames})
        VALUES (${placeholders})
    `;

    try {
        const [result] = await db.execute(insertSqlQuery, values);
        return result.insertId;
    } catch (err) {
        handleDatabaseError(err, tableName);
    }
}

module.exports = {
    connectToDatabase,
    isDatabaseEmpty,
    closeDatabaseConnection,
    getUserByUsername,
    getUserById,
    getTasks,
    insertIntoTable,
};