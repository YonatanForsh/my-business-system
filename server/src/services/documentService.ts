import { documentDTO } from "../dto/documentDTO";
import DocumentModel from "../models/DocumentModel";
import userService from "./userService";

const getUserDocuments = async (userId: string) => {
  try {
    const user = await userService.userInDB(userId);   
    const allDocuments = await DocumentModel.find({ user: userId });
    return allDocuments;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המסמכים: ${error.message}`);
  }
};

const getUserDocumentsByType = async (userId: string, documentType: string) => {
  try {
    const documentsByTypes = await DocumentModel.find({
      user: userId,
      type: documentType,
    });
    return documentsByTypes;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המסמכים: ${error.message}`);
  }
};

const addDocument = async (document: documentDTO) => {
  try {
    const lastDocument = await DocumentModel.findOne({
      type: document.type,
    })
      .sort({ date: -1 })
      .exec();
    console.log(lastDocument)
    document.number = lastDocument ? lastDocument.number + 1 : 10001;
    const newDocument = new DocumentModel(document);
    return await newDocument.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת יצירת המסמך: ${error.message}`);
  }
};

const updateDocument = async (documentId: string, document: documentDTO) => {
  try {
    const updatedDocument = await DocumentModel.findOneAndUpdate(
      { _id: documentId, documentStatus: "שמור זמנית" },
      document,
        { new: true }
    );
    return updatedDocument;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון המסמך: ${error.message}`);
  }
};

const deleteDocument = async (documentId: string) => {
  try {
    const document = await DocumentModel.findByIdAndDelete(documentId);
    return document;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת המסמך: ${error.message}`);
  }
};

export default {
  getUserDocuments,
  getUserDocumentsByType,
  addDocument,
  updateDocument,
  deleteDocument
};