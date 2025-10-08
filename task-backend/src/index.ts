import express from "express";
import mysql from "mysql2/promise";

const app = express();
app.use(express.json());

// Database connection helper
async function getDB() {
  return await mysql.createConnection({
    socketPath: `/cloudsql/${process.env.INSTANCE_CONNECTION_NAME}`,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  });
}

// ---- Account Endpoints ----
app.get("/api/account", async (req, res) => {
  try {
    const db = await getDB();
    const [rows] = await db.query("SELECT * FROM account");
    res.json(rows);
  } catch (err: any) {
    console.error("SQL error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/account", async (req, res) => {
  try {
    const { fname, lname, email, password, dob, role_id } = req.body;
    const db = await getDB();
    const [result] = await db.query(
      "INSERT INTO account (acc_fname, acc_lname, acc_email, acc_password, acc_dob, role_id) VALUES (?, ?, ?, ?, ?, ?)",
      [fname, lname, email, password, dob, role_id]
    );
    res.json({ insertId: (result as any).insertId });
  } catch (err: any) {
    console.error("SQL error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ---- Club Endpoints ----
app.get("/api/club", async (req, res) => {
  try {
    const db = await getDB();
    const [rows] = await db.query("SELECT * FROM club");
    res.json(rows);
  } catch (err: any) {
    console.error("SQL error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/club", async (req, res) => {
  try {
    const { club_name, club_desc } = req.body;
    const db = await getDB();
    const [result] = await db.query(
      "INSERT INTO club (club_name, club_desc) VALUES (?, ?)",
      [club_name, club_desc]
    );
    res.json({ insertId: (result as any).insertId });
  } catch (err: any) {
    console.error("SQL error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ---- Root health check ----
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(process.env.PORT || 8080, () => {
  console.log("Backend running on port 8080");
});
