import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "Secrete";

export const generateToken = ( payload: Object)=>{
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "4h"});
}

export const verifyToken =  (token:string) =>{
    return jwt.verify(token,JWT_SECRET);
}