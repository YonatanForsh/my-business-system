import { ProductDTO } from "../dto/productDTO";
import PersonModel from "../models/PersonModel";
import ProductModel from "../models/ProductModel";
import userService from "./userService";

const getUserProducts = async (userId: string) => {
  try {
    await userService.userInDB(userId);
    const userProducts = await ProductModel.find({ user: userId }).lean();
    const returnProducts = await Promise.all(
      userProducts.map(async (product) => ({
        ...product,
        provider:
          (await PersonModel.findById(product.provider).lean())?.name || null,
      }))
    );
    return returnProducts;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת המוצרים: ${error.message}`);
  }
};

const addProduct = async (product: ProductDTO) => {
  try {
    const newProduct = new ProductModel(product);
    return await newProduct.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת הוספת המוצר: ${error.message}`);
  }
};

const updateProductDetails = async (productId: string, product: ProductDTO) => {
  try {
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      productId,
      product,
      { new: true }
    );
    return updatedProduct;
  } catch (error) {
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

export default {
  getUserProducts,
  addProduct,
  updateProductDetails,
  resetStock,
  deleteProduct,
};
