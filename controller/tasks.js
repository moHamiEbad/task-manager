const dbModules = require("./db_modules");
const AppError = require("../model/AppError");
const BaseController = require("./BaseController");
const {getTasks, insertIntoTable, getUserById} = dbModules;

class TasksController extends BaseController {
    constructor() {
        super();

        this.getCurrentUserTasks = this.wrap(this.getCurrentUserTasks);
        this.addTask = this.wrap(this.addTask);
    }

    async getCurrentUserTasks(req, res, next) {
        const userId = req.user.id;

        if (!Number.isInteger(userId) || userId <= 0) {
            return next(new AppError("Invalid user id", 400));
        }

        const user = await getUserById(userId);

        if (!user) {
            throw new AppError("User does not exist", 404);
        }

        const tasks = await getTasks(userId);

        res.status(200).json({
            status: "ok",
            message: {
                tasks: tasks,
            }
        });
    }


    async addTask(req, res, next) {
        const userId = Number(req.user.id);
        const title = req.body.title;
        const description = req.body.description;

        if (!Number.isInteger(userId) || userId <= 0) {
            return next(new AppError("Invalid user id", 400));
        }

        if (!title) {
            return next(new AppError("Task title is required", 400));
        }

        const task = {
            title,
            description,
            user_id: userId,
        };

        const taskId = await insertIntoTable("tasks", task)

        res.status(201).json({
            status: "ok",
            message: `Task ID: ${taskId}`,
        });
    }
}

module.exports = new TasksController();