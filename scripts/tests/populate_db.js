const dbModules = require("../../controller/db_modules.js");
const hashModules = require("../../controller/hash_modules");

const isDatabaseEmpty = dbModules.isDatabaseEmpty;
const insertIntoTable = dbModules.insertIntoTable;
const closeDatabaseConnection = dbModules.closeDatabaseConnection;

// TODO: SET THESE CONSTANTS AS ENV VARS
const numberOfTestUsers = 1000;
const maxNumberOfTasksPerUser = 100;

const usersTable = "users";
const tasksTable = "tasks";


async function main() {
    const databaseIsEmpty = await isDatabaseEmpty();

    if (!databaseIsEmpty) {
        console.log("Database already has data. Skipping population.");
        return;
    }

    for (let i = 0; i < numberOfTestUsers; i++) {
        const user = {
            username: "username_" + i,
            email: "username_" + i + "@gmail.com",
        };

        user.password_hash = await hashModules.hash("password_" + i)

        const userID = await insertIntoTable(usersTable, user);

        const numberOfTasks = Math.floor(Math.random() * (maxNumberOfTasksPerUser + 1));

        for (let j = 0; j < numberOfTasks; j++) {
            const task = {
                title: "Task " + i + "_" + j,
                description: "description " + j + " for user " + i,
                user_id: userID,
            };

            await insertIntoTable(tasksTable, task);
        }

        console.log(
            "Inserted user " +
            (i + 1) +
            "/" +
            numberOfTestUsers +
            " with " +
            numberOfTasks +
            " tasks"
        );
    }
}

main()
    .then(async () => {
        await closeDatabaseConnection();
    })
    .catch(async (error) => {
        console.error("Failed to populate database:");
        console.error(error);
        await closeDatabaseConnection();
        process.exit(1);
    });
