import { documentDTO } from "../dto/documentDTO";
import DocumentModel, { IDocumentProduct } from "../models/DocumentModel";
import PersonModel from "../models/PersonModel";
import ProductModel from "../models/ProductModel";
import userService from "./userService";

const getUserDocuments = async (userId: string) => {
  try {
    await userService.userInDB(userId);
    const userDocuments = await DocumentModel.find({ user: userId }).lean();
    const returnDocuments = await Promise.all(userDocuments.map(enrichDocument));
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
    const returnDocuments = await Promise.all(documentsByTypes.map(enrichDocument));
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
    document.number = lastDocument ? lastDocument.number + 1 : 10001;
    document.date = new Date(Date.now());
    const newDocument = new DocumentModel(document);
    await newDocument.save();
    return await enrichDocument(newDocument.toObject());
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
    return { ...document, sum: await calculateDocumentSum(document.productList as IDocumentProduct[]), person: (await PersonModel.findById(document.person).lean()) || null};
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
  const productIds = productList.map(p => p.product);
  const products = await ProductModel.find({ _id: { $in: productIds } }).select("price").lean();
  const productMap = new Map(products.map(p => [p._id.toString(), p.price]));
  let sum = 0;
  for (const { product, count } of productList) {
    const price = productMap.get(product.toString()) || 0;
    sum += price * count;
  }
  return sum;
};


const enrichDocument = async (document: any) => {
  const sum = await calculateDocumentSum(document.productList as IDocumentProduct[]);
  const person = await PersonModel.findById(document.person).lean();
  const enrichedProductList = await Promise.all(
    (document.productList as IDocumentProduct[]).map(async (productItem) => {
      const fullProduct = await ProductModel.findById(productItem.product).lean();
      return {
        product: fullProduct,
        discount: productItem.discount,
        count: productItem.count,
        isReady: productItem.isReady
      };
    })
  );

  return {
    ...document,
    person,
    sum,
    productList: enrichedProductList,
  };
};



export default {
  getUserDocuments,
  getUserDocumentsByType,
  addDocument,
  updateDocument,
  changeDocumentStatus,
  deleteDocument,
};
