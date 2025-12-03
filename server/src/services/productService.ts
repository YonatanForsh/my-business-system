import mongoose from "mongoose";
import { ProductDTO } from "../dto/productDTO";
import PersonModel from "../models/PersonModel";
import ProductModel from "../models/ProductModel";
import userService from "./userService";

const getUserProducts = async (userId: string) => {
  try {
    await userService.userInDB(userId);
    const userProducts = await ProductModel.find({ user: userId }).lean();
    const returnProducts = await Promise.all(userProducts.map(formatProduct));
    return returnProducts;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המוצרים: ${error.message}`);
  }
};


const addProduct = async (product: ProductDTO) => {
  try {
    const newProduct = new ProductModel(product);
    const savedProduct = await newProduct.save();
    const savedProductLean = await ProductModel.findById(savedProduct._id).lean();
    return await formatProduct(savedProductLean);
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת הוספת המוצר: ${error.message}`);
  }
};

const updateProductDetails = async (productId: string, product: ProductDTO) => {
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw new Error(`המזהה שסופק אינו תקין: ${productId}`);
  }
  try {
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      productId,
      product,
      { new: true }
    ).lean();

    return await formatProduct(updatedProduct);
  } catch (error: any) {
    console.error("שגיאה:", error);
    throw new Error(`אירעה שגיאה בעת עדכון המוצר: ${error.message}`);
  }
};


const resetStock = async (userId: string) => {
  try {
    await userService.userInDB(userId);
    await ProductModel.updateMany({ user: userId }, { countInStock: 0 });
    return "המלאי אופס בהצלחה";
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת איפוס המלאי: ${error.message}`);
  }
};

const deleteProduct = async (productId: string) => {
  try {
    return await ProductModel.findByIdAndDelete(productId);
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת המוצר: ${error.message}`);
  }
};

const formatProduct = async (product: any) => {
  const provider = await PersonModel.findById(product.provider).lean();
  return {
    ...product,
    provider: provider?.name || null,
  };
};

export default {
  getUserProducts,
  addProduct,
  updateProductDetails,
  resetStock,
  deleteProduct,
};
