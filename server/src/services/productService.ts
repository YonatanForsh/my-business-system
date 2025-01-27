import { ProductDTO } from "../dto/productDTO";
import ProductModel from "../models/ProductModel";

const getUserProducts = async (userId: string) => {
    try {
        const allProducts = await ProductModel.find({ user: userId });
        return allProducts;
    } catch (error) {
        throw new Error("אירעה שגיאה בעת טעינת המוצרים");
    }
};

const addProduct = async (product: ProductDTO) => {
    try {
        const newProduct = new ProductModel(product);
        return await newProduct.save();
    } catch (error) {
        throw new Error("אירעה שגיאה בעת הוספת המוצר");
    }
};

const updateProductDetails = async (productId: string, product: ProductDTO) => {
    try {
        const updatedProduct = await ProductModel.findByIdAndUpdate(productId, product);
        return updatedProduct;
    } catch (error) {
        throw new Error("אירעה שגיאה בעת עדכון המוצר");
    }
};

const deleteProduct = async (productId: string) => {
    try {
        const product = await ProductModel.findByIdAndDelete(productId);
        return "המוצר נמחק לצמיתות";
    } catch (error) {
        throw new Error("אירעה שגיאה בעת מחיקת המוצר");
    }
};

export default {
    getUserProducts,
    addProduct,
    updateProductDetails,
    deleteProduct
};

