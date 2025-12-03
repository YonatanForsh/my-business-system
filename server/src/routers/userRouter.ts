import { Router } from "express";
import { deleteUser, login, register, updateUserDetails } from "../controllers/userController";

const userRouter = Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.put("/:userId", updateUserDetails);
userRouter.delete("/:userId", deleteUser);

export default userRouter;
