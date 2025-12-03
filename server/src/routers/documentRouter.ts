import { Router } from "express";
import { addDocument, changeDocumentStatus, deleteDocument, getUserDocuments, getUserDocumentsByType, updateDocument } from "../controllers/documentController";

const documentRouter = Router();

documentRouter.get("/:userId", getUserDocuments);
documentRouter.get("/:userId/:type", getUserDocumentsByType);
documentRouter.post("/", addDocument);
documentRouter.patch("/:documentId", changeDocumentStatus);
documentRouter.put("/:documentId", updateDocument);
documentRouter.delete("/:documentId", deleteDocument);

export default documentRouter;
