import { Request, Response } from "express";
import documentService from "../services/documentService";

export const getUserDocuments = async(req: Request, res: Response) => {
    try {
        const documents = await documentService.getUserDocuments(req.params.userId);
        res.status(200).json(documents);
    } catch (error) {
        res.status(500).json({ message: `אירעה שגיאה בעת טעינת המסמכים: ${error.message}` });
    }
};

export const getUserDocumentsByType = async(req: Request, res: Response) => {
    try {
        const documents = await documentService.getUserDocumentsByType(req.params.userId, req.params.type);
        res.status(200).json(documents);
    } catch (error) {
        res.status(500).json({ message: `אירעה שגיאה בעת טעינת המסמכים: ${error.message}` });
    }
};

export const addDocument = async(req: Request, res: Response) => {
    try {
        const document = await documentService.addDocument(req.body);
        res.status(200).json(document);
    } catch (error) {
        res.status(500).json({ message: `אירעה שגיאה בעת יצירת המסמך: ${error.message}` });
    }
};

export const updateDocument = async(req: Request, res: Response) => {
    try {
        const document = await documentService.updateDocument(req.params.documentId, req.body);
        res.status(200).json(document);
    } catch (error) {
        res.status(500).json({ message: `אירעה שגיאה בעת עדכון המסמך: ${error.message}` });
    }
};

export const changeDocumentStatus = async(req: Request, res: Response) => {
    try {
        const document = await documentService.changeDocumentStatus(req.params.documentId, req.body.status);
        res.status(200).json(document);
    } catch (error) {
        res.status(500).json({ message: `אירעה שגיאה בעת עדכון המסמך: ${error.message}` });
    }
};

export const deleteDocument = async(req: Request, res: Response) => {
    try {
        const document = await documentService.deleteDocument(req.params.documentId);
        res.status(200).json(document);
    } catch (error) {
        res.status(500).json({ message: `אירעה שגיאה בעת מחיקת המסמך: ${error.message}` });
    }
};
