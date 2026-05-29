const express = require("express");
const taskController = require("../controller/tasks");
const router = express.Router();

router.route("/:id/tasks")
    .get(taskController.getCurrentUserTasks)
    .post(taskController.addTask);

module.exports = router;
