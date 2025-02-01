import { Router } from "express";
import { addDocument, deleteDocument, getUserDocuments, getUserDocumentsByType, updateDocument } from "../controllers/documentController";

const documentRouter = Router();

documentRouter.get("/:userId", getUserDocuments);
documentRouter.get("/:userId/:type", getUserDocumentsByType);
documentRouter.post("/", addDocument);
documentRouter.put("/:documentId", updateDocument);
documentRouter.delete("/:documentId", deleteDocument);

export default documentRouter;
