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
        const userId = Number(req.params.id);

        if (!Number.isInteger(userId) || userId <= 0) {
            return next(new AppError("Invalid user id", 400));
        }

        const user = await getUserById(userId);

        if (!user) {
            throw new AppError("User does not exist", 404);
        }

        getTasks(userId)
            .then((tasks) => {
                res.status(200).json({
                    status: "ok",
                    message: {
                        tasks: tasks,
                    }
                })
            })
            .catch((err) => next(err));
    }


    async addTask(req, res, next) {
        const userId = Number(req.params.id);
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

        insertIntoTable("tasks", task)
            .then((taskId) => {
                res.status(201).json({
                    status: "ok",
                    message: `Task ID: ${taskId}`,
                });
            })
            .catch((err) => next(err));
    }
}

module.exports = new TasksController();