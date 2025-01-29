import { Request, Response } from "express";
import providerService from "../services/providerService";

export const getUserProviders = async (req: Request, res: Response) => {
    try {
        const customers = await providerService.getUserProviders(req.params.userId);
        res.status(200).json(customers);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const addProvider = async (req: Request, res: Response) => {
    try {
        const newCustomer = await providerService.addProvider(req.body);
        res.status(201).json(newCustomer);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const updateProviderDetails = async (req: Request, res: Response) => {
    try {
        const updatedCustomer = await providerService.updateProviderDetails(req.params.providerId, req.body);
        res.status(200).json(updatedCustomer);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const addProviderTransaction = async (req: Request, res: Response) => {
    try {
        const updatedCustomer = await providerService.addProviderTransaction(req.params.providerId, req.body);
        res.status(200).json(updatedCustomer);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};

export const deleteProvider = async (req: Request, res: Response) => {
    try {
        const message = await providerService.deleteProvider(req.params.providerId);
        res.status(200).json(message);
    } catch (error) {
        res.status(500).json((error as Error).message);
    }
};
