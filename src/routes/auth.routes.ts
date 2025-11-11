import { Router } from "express";
import { register, login, logout } from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";
import { body } from "express-validator";
import { validate } from "../middleware/validate";

export const authRouter = Router();

authRouter.post("/register",
    [
        body("name").notEmpty().withMessage("Name is required"),
        body("email").isEmail().withMessage("Invalid email format"),
        body("password").isLength({ min: 6 }).withMessage("Password must be 6+ chars"),
    ], register);

authRouter.post("/login", [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").isLength({ min: 6 }).withMessage("Password must be 6+ chars"),
], login);
authRouter.post("/logout", authenticate, logout);

