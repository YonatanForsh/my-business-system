import { documentDTO } from "../dto/documentDTO";
import CustomerDocumentModel from "../models/CustomerDocumentModel";

const getAllUserCustomerDocuments = async (userId: string) => {
  try {
    const allDocuments = await CustomerDocumentModel.find({ user: userId });
    return allDocuments;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המסמכים: ${error.message}`);
  }
};

const getUserCustomerDocumentsByType = async (
  userId: string,
  documentType: string
) => {
  try {
    const documentsByTypes = await CustomerDocumentModel.find({
      user: userId,
      type: documentType,
    });
    return documentsByTypes;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המסמכים: ${error.message}`);
  }
};

const addCustomerDocument = async (document: documentDTO) => {
  try {
    const lastDocument = await CustomerDocumentModel.findOne({
      TYPE: document.type,
    })
      .sort({ NUMBER: -1 })
      .exec();
    document.number = lastDocument ? lastDocument.number + 1 : 10001;
    const newDocument = new CustomerDocumentModel(document);
    return await newDocument.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת יצירת המסמך: ${error.message}`);
  }
};

const updateCustomerDocument = async (
  documentId: string,
  document: documentDTO
) => {
  try {
    const updatedDocument = await CustomerDocumentModel.findByIdAndUpdate(
      documentId,
      document
    );
    return updatedDocument;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון המסמך: ${error.message}`);
  }
};

const deleteCustomerDocument = async (documentId: string) => {
  try {
    const document = await CustomerDocumentModel.findByIdAndDelete(documentId);
    return document;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת המסמך: ${error.message}`);
  }
};

export default {
  getAllUserCustomerDocuments,
  getUserCustomerDocumentsByType,
  addCustomerDocument,
  updateCustomerDocument,
  deleteCustomerDocument,
};
