import { taskDTO } from "../dto/taskDTO";
import TaskModel from "../models/TaskModel";

const getUserTasks = async (userId: string) => {
  try {
    const allTask = await TaskModel.find({ user: userId });
    return allTask;
  } catch (error) {
    throw Error("אירעה שגיאה בעת טעינת המשימות");
  }
};

const addTask = async (task: taskDTO) => {
  try {
    const newTask = new TaskModel(task);
    return await newTask.save();
  } catch (error) {
    throw Error("אירעה שגיאה בעת יצירת המשימה");
  }
};

const updateTask = async (taskId: string, task: taskDTO) => {
  try {
    const updatedTask = await TaskModel.findByIdAndUpdate(taskId, task, { new: true });
    return updatedTask;
  } catch (error) {
    throw Error("אירעה שגיאה בעת עדכון המשימה");
  }
};

const deleteTask = async (taskId: string) => {
  try {
    const task = await TaskModel.findByIdAndDelete(taskId);
    return task;
  } catch (error) {
    throw Error("אירעה שגיאה בעת מחיקת המשימה");
  }
};

export default {
  getUserTasks,
  addTask,
  updateTask,
  deleteTask
};
