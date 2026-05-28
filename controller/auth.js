const dbModules = require("./db_modules");
const {getUserByUsername, insertIntoTable} = dbModules;
const hashModules = require('./hash_modules')
const AppError = require("../model/AppError");

async function login(req, res, next) {
    try {
        const username = req.body.username;
        const password = req.body.password;

        if (!username || !password) throw new AppError("Username and password are required", 400);

        const user = await getUserByUsername(username)

        if (!user) throw new AppError("Invalid username or password", 401);

        const passwordIsCorrect = await hashModules.compare(
            password,
            user.password_hash
        );

        if (!passwordIsCorrect) throw new AppError("Invalid username or password", 401);

        res.status(200).json({
            status: "ok",
            message: `User ID: ${user.id}`,
        });
    } catch (err) {
        next(err);
    }
}

async function signup(req, res, next) {
    try {
        const username = req.body.username;
        const email = req.body.email;
        const password = req.body.password;

        if (!username || !email || !password) {
            throw new AppError("Username, email, and password are required", 400);
        }

        const passwordHash = await hashModules.hash(password);

        const user = {
            username,
            email,
            password_hash: passwordHash,
        };

        const userId = await insertIntoTable("users", user);

        res.status(201).json({
            status: "ok",
            message: `User ID: ${userId}`,
        });
    } catch (err) {
        next(err);
    }
}


module.exports = {
    login,
    signup,
};