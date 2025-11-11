import { Router } from "express";
import { profile} from "../controllers/user.controller";
import { authenticate } from "../middleware/auth.middleware";

export const userRouter = Router();

userRouter.get("/me",authenticate, profile);
