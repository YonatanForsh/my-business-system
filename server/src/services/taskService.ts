import { taskDTO } from "../dto/taskDTO";
import TaskModel from "../models/TaskModel";
import userService from "./userService";

const getUserTasks = async (userId: string) => {
  try {
    const user = await userService.userInDB(userId);
    const allTask = await TaskModel.find({ user: userId });
    return allTask;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המטלות: ${error.message}`);
  }
};

const addTask = async (task: taskDTO) => {
  try {
    const newTask = new TaskModel(task);
    return await newTask.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת יצירת המטלה: ${error.message}`);
  }
};

const updateTask = async (taskId: string, task: taskDTO) => {
  try {
    const updatedTask = await TaskModel.findByIdAndUpdate(taskId, task, { new: true });
    return updatedTask;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון המטלה: ${error.message}`);
  }
};

const deleteTask = async (taskId: string) => {
  try {
    const task = await TaskModel.findByIdAndDelete(taskId);
    return task;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת המטלה: ${error.message}`);
  }
};

export default {
  getUserTasks,
  addTask,
  updateTask,
  deleteTask
};
