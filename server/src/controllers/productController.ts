import e, { Request, Response } from "express";
import productService from "../services/productService";

export const getUserProducts = async (req: Request, res: Response) => {
    try {
        const products = await productService.getUserProducts(req.params.userId);
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const addProduct = async (req: Request, res: Response) => {
    try {
        const newProduct = await productService.addProduct(req.body);
        res.status(200).json(newProduct);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const updateProductDetails = async (req: Request, res: Response) => {
    try {
        const updatedProduct = await productService.updateProductDetails(req.params.productId, req.body);
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const resetStock = async (req: Request, res: Response) => {
    try {
        const resetMessage = await productService.resetStock(req.params.userId);
        res.status(200).json(resetMessage);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const deletedProduct = await productService.deleteProduct(req.params.productId);
        res.status(200).json(deletedProduct);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};
