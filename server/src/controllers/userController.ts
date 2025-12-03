import { Request, Response } from "express";
import { userDTO } from "../dto/userDTO";
import userService from "../services/userService";
import { loginDTO } from "../dto/loginDTO";

export const register = async (req: Request<any, any, userDTO>, res: Response) => {
    try {
        const newUser = await userService.createUser(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const login = async (req: Request<any, any, loginDTO>, res: Response) => {
    try {
        const user = await userService.userLogin(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const updateUserDetails = async (req: Request<any, any, userDTO>, res: Response) => {
    try {
        const updatedUser = await userService.updateUserDetails(req.params.userId, req.body);
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const deleteUser = async (req: Request<any, any, userDTO>, res: Response) => {
    try {
        const deleteMessage = await userService.deleteUser(req.params.userId);
        res.status(200).json(deleteMessage);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};