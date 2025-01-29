import { Router } from "express";
import { addProduct, deleteProduct, getUserProducts, updateProduct } from "../controllers/productController";

const productRouter = Router();

productRouter.get("/user/:userId", getUserProducts);
productRouter.post("/", addProduct);
productRouter.put("/:productId", updateProduct);
productRouter.delete("/:productId", deleteProduct);

export default productRouter;
