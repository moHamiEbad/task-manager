const mysql = require("mysql2/promise");

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  console.log("Connected to MySQL");

  const [result] = await connection.execute(
    `
    INSERT INTO users (username, email, password)
    VALUES (?, ?, ?)
    `,
    ["test_user", "test@example.com", "test_password"]
  );

  console.log("Inserted user with id:", result.insertId);

  await connection.end();
}

main().catch((error) => {
  console.error("Failed to populate database:");
  console.error(error);
  process.exit(1);
});