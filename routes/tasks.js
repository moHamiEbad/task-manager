const express = require("express");
const dbModules = require("../controller/db_modules");
const {getAllTasks, addTask} = require("../controller/tasks");
const router = express.Router();



router.get("/:id/tasks", getAllTasks);

router.post("/:id/add-task", addTask);

module.exports = router;
