import { documentDTO } from "../dto/documentDTO";
import ProviderDocumentModel from "../models/ProviderDocumentModel";

const getAllUserProviderDocuments = async (userId: string) => {
    try {
        const allDocuments = await ProviderDocumentModel.find({ user: userId });
        return allDocuments;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת טעינת המסמכים: ${error.message}`);
    }
};

const getUserProviderDocumentsByType = async (userId: string, documentType: string) => {
    try {
        const documentsByTypes = await ProviderDocumentModel.find({ user: userId, type: documentType });
        return documentsByTypes;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת טעינת המסמכים: ${error.message}`);
    }
};

const addProviderDocument = async (document: documentDTO) => {
    try {
        const lastDocument = await ProviderDocumentModel.findOne({ TYPE: document.type }).sort({ NUMBER: -1 }).exec();
        document.number = lastDocument ? lastDocument.number + 1 : 10001
        const newDocument = new ProviderDocumentModel(document);
        return await newDocument.save();
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת יצירת המסמך: ${error.message}`);
    }
};

const updateProviderDocument = async (documentId: string, document: documentDTO) => {
    try {
        const updatedDocument = await ProviderDocumentModel.findByIdAndUpdate(documentId, document);
        return updatedDocument;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת עדכון המסמך: ${error.message}`);
    }
};

const deleteProviderDocument = async (documentId: string) => {
    try {
        const deletedDocument = await ProviderDocumentModel.findByIdAndDelete(documentId);
        return deletedDocument;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת מחיקת המסמך: ${error.message}`);
    }
};

export default {
    getAllUserProviderDocuments,
    getUserProviderDocumentsByType,
    addProviderDocument,
    updateProviderDocument,
    deleteProviderDocument
};
