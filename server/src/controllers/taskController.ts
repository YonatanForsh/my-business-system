import { Request, Response } from "express";
import taskService from "../services/taskService";

export const getUserTasks = async (req: Request, res: Response) => {
    try {
        const tasks = await taskService.getUserTasks(req.params.userId);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const addTask = async (req: Request, res: Response) => {
    try {
        const newTask = await taskService.addTask(req.body);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const updateTask = async (req: Request, res: Response) => {
    try {
        const updatedTask = await taskService.updateTask(req.params.taskId, req.body);
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const deleteTask = async (req: Request, res: Response) => {
    try {
        const task = await taskService.deleteTask(req.params.taskId);
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};
