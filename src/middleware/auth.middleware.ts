import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { pool } from "../config/db";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const payload: any = jwt.verify(token, JWT_SECRET);
    const [rows]: any = await pool.query("SELECT * FROM users WHERE id = ?", [payload.id]);
    if (!rows.length || rows[0].token !== token) {
      return res.status(401).json({ message: "Session expired, please login again" });
    }
    (req as any).user = rows[0];
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};