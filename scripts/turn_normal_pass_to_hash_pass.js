const {hash} = require("../controller/hash_modules.js");
const dbModules = require("../controller/db_modules");

const {connectToDatabase, closeDatabaseConnection} = dbModules;

const SALT_ROUNDS = 10;
const BATCH_SIZE = 100;

async function main() {
    const db = await connectToDatabase();

    let totalUsersUpdated = 0;

    while (true) {
        const [users] = await db.execute(
            `
                SELECT id, password
                FROM users
                WHERE password_hash IS NULL
                ORDER BY id
                    LIMIT ${BATCH_SIZE}
            `
        );

        if (users.length === 0) {
            break;
        }

        for (const user of users) {
            const passwordHash = await hash(user.password_hash);

            await db.execute(
                `
                    UPDATE users
                    SET password_hash = ?
                    WHERE id = ?
                `,
                [passwordHash, user.id]
            );

            totalUsersUpdated += 1;
        }

        console.log(`Updated ${totalUsersUpdated} users so far...`);
    }

    console.log(`Finished. Updated ${totalUsersUpdated} users.`);
}

main()
    .then(async () => {
        await closeDatabaseConnection();
    })
    .catch(async (error) => {
        console.error("Backfill failed:");
        console.error(error);
        await closeDatabaseConnection();
        process.exit(1);
    });