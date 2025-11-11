import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../config/db";
import { generateToken, verifyToken } from "../utils/jwt";
import { error } from "console";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if ((rows as any[]).length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hash = await bcrypt.hash(password, 10);
    await pool.query("INSERT INTO users (email, password) VALUES (?, ?)", [email, hash]);

    res.json({ message: "User registered successfully" });
  }
  catch (err) {
    error();
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const [rows]: any = await pool.query("SELECT * FROM users WHERE email = ?", [email]);

    if (!rows.length) return res.status(400).json({ message: "Invalid credentials" });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken({ id: user.id });
    await pool.query("UPDATE users SET token = ? WHERE id = ?", [token, user.id]);

    res.cookie("token", token, { httpOnly: true });
    res.json({ message: "Login successful" });
  } catch (err) {
    error();
  }
};

export const logout = async (req: Request, res: Response) => {
  const token = req.cookies.token;
  if (!token) return res.status(400).json({ message: "Not logged in" });

  try {
    const payload: any = verifyToken(token);
    await pool.query("UPDATE users SET token = NULL WHERE id = ?", [payload.id]);
    res.clearCookie("token");
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(400).json({ message: "Invalid token" });
    error();
  }
};