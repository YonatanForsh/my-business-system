import { Request, Response } from "express";
import providerDocumentService from "../services/providerDocumentService";

export const getAllUserProviderDocuments = async (req: Request, res: Response) => {
    try {
        const allDocuments = await providerDocumentService.getAllUserProviderDocuments(req.params.userId);
        res.status(200).json(allDocuments);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת טעינת המסמכים" });
    }
};

export const getUserProviderDocumentsByType = async (req: Request, res: Response) => {
    try {
        const documentsByTypes = await providerDocumentService.getUserProviderDocumentsByType(req.params.userId, req.params.type);
        res.status(200).json(documentsByTypes);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת טעינת המסמכים" });
    }
};

export const addProviderDocument = async (req: Request, res: Response) => {
    try {
        const newProviderDocument = await providerDocumentService.addProviderDocument(req.body);
        res.status(201).json(newProviderDocument);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת יצירת המסמך" });
    }
};

export const updateProviderDocument = async (req: Request, res: Response) => {
    try {
        const updatedDocument = await providerDocumentService.updateProviderDocument(req.params.documentId, req.body);
        res.status(200).json(updatedDocument);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת עדכון המסמך" });
    }
};

export const deleteProviderDocument = async (req: Request, res: Response) => {
    try {
        const deletedDocument = await providerDocumentService.deleteProviderDocument(req.params.documentId);
        res.status(200).json(deletedDocument);
    } catch (error) {
        res.status(500).json({ message: "אירעה שגיאה בעת מחיקת המסמך" });
    }
};
