import { Request, Response } from "express";
import customerDocumentService from "../services/customerDocumentService";

export const getAllUserCustomerDocuments = async (req: Request, res: Response) => {
    try {
        const allDocuments = await customerDocumentService.getAllUserCustomerDocuments(req.params.userId);
        res.status(200).json(allDocuments);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת טעינת המסמכים" });
    }
};

export const getUserCustomerDocumentsByType = async (req: Request, res: Response) => {
    try {
        const documentsByTypes = await customerDocumentService.getUserCustomerDocumentsByType(req.params.userId, req.params.type);
        res.status(200).json(documentsByTypes);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת טעינת המסמכים" });
    }
};

export const addCustomerDocument = async (req: Request, res: Response) => {
    try {
        const newDocument = await customerDocumentService.addCustomerDocument(req.body);
        res.status(200).json(newDocument);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת הוספת המסמך" });
    }
};

export const updateCustomerDocument = async (req: Request, res: Response) => {
    try {
        const updatedDocument = await customerDocumentService.updateCustomerDocument(req.params.documentId, req.body);
        res.status(200).json(updatedDocument);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת עדכון המסמך" });
    }
};

export const deleteCustomerDocument = async (req: Request, res: Response) => {
    try {
        await customerDocumentService.deleteCustomerDocument(req.params.documentId);
        res.status(200).json({ message: "המסמך נמחק בהצלחה" });
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת מחיקת המסמך" });
    }
};

