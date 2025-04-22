import { documentDTO } from "../dto/documentDTO";
import DocumentModel, { IDocumentProduct } from "../models/DocumentModel";
import PersonModel from "../models/PersonModel";
import ProductModel from "../models/ProductModel";
import userService from "./userService";

const getUserDocuments = async (userId: string) => {
  try {
    await userService.userInDB(userId);
    const userDocuments = await DocumentModel.find({ user: userId }).lean();
    const returnDocuments = await Promise.all(
      userDocuments.map(async (document) => ({
        ...document,
        sum: await calculateDocumentSum(document.productList as IDocumentProduct[]),
        person:
          (await PersonModel.findById(document.person).select("name").lean())?.name || null,
      }))
    );

    return returnDocuments;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המסמכים: ${error.message}`);
  }
};

const getUserDocumentsByType = async (userId: string, documentType: string) => {
  try {
    const documentsByTypes = await DocumentModel.find({
      user: userId,
      type: documentType,
    }).lean();
    const returnDocuments = await Promise.all(
      documentsByTypes.map(async (document) => ({
        ...document,
        sum: await calculateDocumentSum(document.productList as IDocumentProduct[]),
        person:
          (await PersonModel.findById(document.person).lean())?.name || null,
      }))
    );
    return returnDocuments;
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
    console.log(lastDocument);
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
    return {...updatedDocument, person: (await PersonModel.findById(document.person).lean())?.name || null};
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון המסמך: ${error.message}`);
  }
};  

const changeDocumentStatus = async (documentId: string, status: string) => {
  try {
    await DocumentModel.updateOne({ _id: documentId }, { $set: { orderStatus: status } });
    const document = await DocumentModel.findById(documentId).lean();
    if (!document) throw new Error("המסמך לא נמצא");
    return { ...document, sum: await calculateDocumentSum(document.productList as IDocumentProduct[]), person: (await PersonModel.findById(document.person).lean())?.name || null};
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון המסמך: ${error.message}`);
  }
};

const deleteDocument = async (documentId: string) => {
  try {
    return await DocumentModel.findByIdAndDelete(documentId);
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת המסמך: ${error.message}`);
  }
};

const calculateDocumentSum = async (productList: IDocumentProduct[]): Promise<number> => {
  return productList.reduce(async (accPromise, { product, count }) => {
    const acc = await accPromise;
    const productObj = await ProductModel.findById(product).select("price");
    return acc + (productObj?.price || 0) * count;
  }, Promise.resolve(0));
};

export default {
  getUserDocuments,
  getUserDocumentsByType,
  addDocument,
  updateDocument,
  changeDocumentStatus,
  deleteDocument,
};
