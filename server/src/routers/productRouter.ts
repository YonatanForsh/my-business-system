import { Router } from "express";
import { addProduct, deleteProduct, getUserProducts, resetStock, updateProduct } from "../controllers/productController";

const productRouter = Router();

productRouter.get("/:userId", getUserProducts);
productRouter.post("/", addProduct);
productRouter.patch("/:userId", resetStock);
productRouter.put("/:productId", updateProduct);
productRouter.delete("/:productId", deleteProduct);

export default productRouter;
