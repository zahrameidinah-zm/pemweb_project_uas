import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    passqord: process.env.DB_PASS,
    database: process.env.DB_NAME,
});

db.connect((error) => {
    if (error) {
        console.error("Error koneksi database", error);
        return;
    }

    console.log("MYSQL berhasil connect");
});

export default db;