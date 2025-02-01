import { Router } from "express";
import { addProviderDocument, deleteProviderDocument, getAllUserProviderDocuments, getUserProviderDocumentsByType, updateProviderDocument } from "../controllers/providerDocumentController";

const providerDocumentRouter = Router();

providerDocumentRouter.get("/:userId", getAllUserProviderDocuments);
providerDocumentRouter.get("/:providerId", getUserProviderDocumentsByType);
providerDocumentRouter.post("/", addProviderDocument);
providerDocumentRouter.put("/:providerId", updateProviderDocument);
providerDocumentRouter.delete("/:providerId", deleteProviderDocument);

export default providerDocumentRouter;
