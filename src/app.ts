import express from "express";
import cookieParser  from "cookie-parser";
import cors from "cors";
import { authRouter } from "./routes/auth.routes"
import { userRouter } from "./routes/user.routes";
import { errorHandler } from "./middleware/error.middleware"

export const app = express();

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}))

app.use(express.json());
app.use(cookieParser());
app.use(errorHandler);

app.use("/api/auth",authRouter);
app.use("/api/user",userRouter);
