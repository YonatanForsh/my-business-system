import { Router } from "express";
import { login, register, updateUserDetails } from "../controllers/userController";

const userRouter = Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.put("/:userId", updateUserDetails);

export default userRouter;
