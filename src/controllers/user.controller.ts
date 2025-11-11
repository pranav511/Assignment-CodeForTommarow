import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../config/db";
import { log } from "console";

export const profile = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user;

        const [rows]: any = await pool.query("SELECT id, email from users where id = ? ", [user.id]);

        if (!rows.length) return res.status(404).json({
            message: "User not found"
        })

        res.json(rows[0]);
    } catch (err) {
        console.log("Profile error",err);
        res.status(500).json({
            message:"Server Error"
        });

       
    }
}