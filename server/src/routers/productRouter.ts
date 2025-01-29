import { Router } from "express";
import { addProduct, deleteProduct, getUserProducts, updateProductDetails } from "../controllers/productController";

const productRouter = Router();

productRouter.get("/user/:userId", getUserProducts);
productRouter.post("/", addProduct);
productRouter.put("/:productId", updateProductDetails);
productRouter.delete("/:productId", deleteProduct);

export default productRouter;
