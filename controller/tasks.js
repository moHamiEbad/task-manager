const dbModules = require("./db_modules");
const {getTasks, insertIntoTable} = dbModules;


function getCurrentUserTasks(req, res) {
    const userId = req.params.id;
    getTasks(userId)
        .then((tasks) => {
            res.json({
                status: "ok",
                message: {
                    tasks: tasks,
                }
            })
        })
        .catch((err) => {
            res.status(404).json({
                status: "error",
                message: err,
            })
        });
}


function addTask(req, res) {
    const task = {
        title: req.body.title,
        description: req.body.description,
        user_id: req.params.id,
    }

    insertIntoTable("tasks", task)
        .then(taskId => {
            res
                .json({
                    status: "ok",
                    message: `Task ID: ${taskId}`,
                })
        })
        .catch((err) => {
            console.log(err);
            res.status(404).json({
                status: "error",
                message: err,
            })
        })
}


module.exports = {
    getCurrentUserTasks,
    addTask,
}