const express = require("express");
const dbModules = require("../controller/db_modules");
const {getCurrentUserTasks, addTask} = require("../controller/tasks");
const router = express.Router();

router.route("/:id/tasks")
    .get(getCurrentUserTasks)
    .post(addTask);

module.exports = router;
