import { Request, Response } from "express";
import { userDTO } from "../dto/userDTO";
import userService from "../services/userService";
import { loginDTO } from "../dto/loginDTO";

const register = async (req: Request<any, any, userDTO>, res: Response) => {
    try {
        const newUser = await userService.createUser(req.body);
        res.status(200).json(newUser);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

const login = async (req: Request<any, any, loginDTO>, res: Response) => {
    try {
        const user = await userService.userLogin(req.body);
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

const getUserTasks = async (req: Request, res: Response) => {
    try {
        const tasks = await userService.getUserTasks(req.params.id);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};
