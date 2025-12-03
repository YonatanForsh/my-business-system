import { Request, Response } from "express";
import shortageService from "../services/shortageService";

export const getUsrShortage = async (req: Request, res: Response) => {
    try {
        const userShortages = await shortageService.getUsrShortage(req.params.userId);
        res.status(200).json(userShortages);
    } catch (error) {
        res.status(500).json("אירעה שגיאה בעת טעינת החוסרים");
    }
};

export const addShortage = async (req: Request, res: Response) => {
    try {
        const newShortage = await shortageService.addShortage(req.body);
        res.status(201).json(newShortage);
    } catch (error) {
        res.status(500).json(`אירעה שגיאה בעת הוספת החוסר: ${error.message}`);
    }
};

export const updateShortage = async (req: Request, res: Response) => {
    try {
        const updatedShortage = await shortageService.updateShortage(req.params.shortageId, req.body);
        res.status(200).json(updatedShortage);
    } catch (error) {
        res.status(500).json(`אירעה שגיאה בעת עדכון החוסר: ${error.message}`);
    }
};

export const deleteShortage = async (req: Request, res: Response) => {
    try {
        await shortageService.deleteShortage(req.params.shortageId);
        res.status(200).json();
    } catch (error) {
        res.status(500).json(`אירעה שגיאה בעת מחיקת החוסר: ${error.message}`);
    }
};
