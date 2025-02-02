import { Router } from "express";
import { addTask, deleteTask, getUserTasks, updateTask } from "../controllers/taskController";

const taskRouter = Router();

taskRouter.get("/:userId", getUserTasks);
taskRouter.post("/", addTask);
taskRouter.put("/:taskId", updateTask);
taskRouter.delete("/:taskId", deleteTask);

export default taskRouter;
