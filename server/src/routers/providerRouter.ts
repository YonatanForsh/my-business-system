import { Router } from "express";
import { addProvider, addProviderTransaction, deleteProvider, getUserProviders, updateProviderDetails } from "../controllers/providerController";

const providerRouter = Router();

providerRouter.get("/:userId", getUserProviders);
providerRouter.post("/", addProvider);
providerRouter.put("/:providerId", updateProviderDetails);
providerRouter.post("/transaction/:providerId", addProviderTransaction);
providerRouter.delete("/:providerId", deleteProvider);

export default providerRouter;
