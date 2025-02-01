import { Router } from "express";
import { getUserPeopleByRole, addPerson, updatePersonDetails, addTransaction, deletePerson } from "../controllers/personController";

const personRouter = Router();

personRouter.get("/:userId/:role", getUserPeopleByRole);
personRouter.post("/", addPerson);
personRouter.put("/:personId", updatePersonDetails);
personRouter.post("/transaction/:personId", addTransaction);
personRouter.delete("/:personId", deletePerson);

export default personRouter;
