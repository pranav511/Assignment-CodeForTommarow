import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();


export const pool = mysql.createPool({
    host:  process.env.HOST || 'localhost',
    user:  process.env.USER ||"root",
    password:  process.env.PASSWORD ||"admin",
    database:  process.env.DATABASE ||"codeForTommarow",
    connectionLimit:  10
})