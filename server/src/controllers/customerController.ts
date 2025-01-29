import { Request, Response } from "express";
import customerService from "../services/customerService";

export const getUserCustomers = async (req: Request, res: Response) => {
    try {
        const customers = await customerService.getUserCustomers(req.params.userId);
        res.status(200).json(customers);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const addCustomer = async (req: Request, res: Response) => {
    try {
        const newCustomer = await customerService.addCustomer(req.body);
        res.status(201).json(newCustomer);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const updateCustomerDetails = async (req: Request, res: Response) => {
    try {
        const updatedCustomer = await customerService.updateCustomerDetails(req.params.customerId, req.body);
        res.status(200).json(updatedCustomer);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const addCustomerTransaction = async (req: Request, res: Response) => {
    try {
        const updatedCustomer = await customerService.addCustomerTransaction(req.params.customerId, req.body);
        res.status(200).json(updatedCustomer);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const deleteCustomer = async (req: Request, res: Response) => {
    try {
        const message = await customerService.deleteCustomer(req.params.customerId);
        res.status(200).json(message);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};
