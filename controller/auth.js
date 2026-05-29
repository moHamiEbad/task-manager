const dbModules = require("./db_modules");
const {getUserByUsername, insertIntoTable} = dbModules;
const hashModules = require('./hash_modules')
const AppError = require("../model/AppError");
const BaseController = require("./BaseController");


class AuthController extends BaseController {
    constructor() {
        super();

        this.login = this.wrap(this.login);
        this.signup = this.wrap(this.signup);
    }

    async login(req, res) {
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
    }

    async signup(req, res) {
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
    }
}

module.exports = new AuthController();