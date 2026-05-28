const dbModules = require("./db_modules");
const {getUserByUsername, insertIntoTable} = dbModules;
const hashModules = require('./hash_modules')

async function login(req, res) {
    try {
        const username = req.body.username;
        const password = req.body.password;

        const user = await getUserByUsername(username)

        if (!user) {
            return res.status(401).json({
                status: "error",
                message: "Invalid username or password",
            });
        }

        const passwordIsCorrect = await hashModules.compare(
            password,
            user.password_hash
        );

        if (!passwordIsCorrect) {
            return res.status(401).json({
                status: "error",
                message: "Invalid username or password",
            });
        }

        res.json({
            status: "ok",
            message: `User ID: ${user.id}`,
        });
    } catch (err) {
        console.log(err);

        res.status(500).json({
            status: "error",
            message: "Internal server error while logging in",
        });
    }
}

async function signup(req, res) {
    try {
        const passwordHash = await hashModules.hash(req.body.password);

        const user = {
            username: req.body.username,
            email: req.body.email,
            password_hash: passwordHash,
        };

        const userId = await insertIntoTable("users", user);

        res.json({
            status: "ok",
            message: `User ID: ${userId}`,
        });
    } catch (err) {
        console.log(err);

        res.status(500).json({
            status: "error",
            message: "Could not create user",
        });
    }
}


module.exports = {
    login,
    signup,
};