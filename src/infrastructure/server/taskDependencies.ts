import { MySqlTaskRepository } from "../../adapters/mysql/MySqlTaskRepository";
import { CreateTask } from "../../application/use-cases/tasks/CreateTask";
import { GetUserTasks } from "../../application/use-cases/tasks/GetUserTasks";
import { TaskController } from "../../adapters/http/controllers/TaskController";

const taskRepository = new MySqlTaskRepository();

const createTask = new CreateTask(taskRepository);

const getUserTasks = new GetUserTasks(taskRepository);

export const taskController = new TaskController(
    createTask,
    getUserTasks,
);