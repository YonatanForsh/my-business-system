import { Router } from "express";
import { addShortage, deleteShortage, getUsrShortage, updateShortage } from "../controllers/shortageController";

const shortageRouter = Router();

shortageRouter.get("/:userId", getUsrShortage);
shortageRouter.post("/", addShortage);
shortageRouter.put("/:shortageId", updateShortage);
shortageRouter.delete("/:shortageId", deleteShortage);

export default shortageRouter;
