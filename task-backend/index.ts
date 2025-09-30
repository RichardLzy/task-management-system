import express from "express";
import mysql from "mysql2/promise";

const app = express();
app.use(express.json());

// Database connection helper
async function getDB() {
  return await mysql.createConnection({
    socketPath: `/cloudsql/${process.env.INSTANCE_CONNECTION_NAME}`,
    user: process.env.DB_USER as string,
    password: process.env.DB_PASS as string,
    database: process.env.DB_NAME as string,
  });
}

// ---- Health Check ----
app.get("/ping", (req, res) => {
  res.send("pong");
});

// ---- ACCOUNT ROUTES ----

// Get all accounts
app.get("/api/account", async (req, res) => {
  try {
    const db = await getDB();
    const [rows] = await db.query("SELECT * FROM account");
    res.json(rows);
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Database query failed" });
  }
});

// Get one account by ID
app.get("/api/account/:id", async (req, res) => {
  try {
    const db = await getDB();
    const [rows] = await db.query("SELECT * FROM account WHERE id = ?", [req.params.id]);
    if ((rows as any).length === 0) {
      return res.status(404).json({ error: "Account not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Database query failed" });
  }
});

// Create a new account
app.post("/api/account", async (req, res) => {
  try {
    const { username, email, password } = req.body; // adjust to match your schema
    const db = await getDB();
    const [result] = await db.query(
      "INSERT INTO account (username, email, password) VALUES (?, ?, ?)",
      [username, email, password]
    );
    res.status(201).json({ id: (result as any).insertId, username, email });
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Database insert failed" });
  }
});

// Update an account
app.put("/api/account/:id", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const db = await getDB();
    const [result] = await db.query(
      "UPDATE account SET username = ?, email = ?, password = ? WHERE id = ?",
      [username, email, password, req.params.id]
    );
    if ((result as any).affectedRows === 0) {
      return res.status(404).json({ error: "Account not found" });
    }
    res.json({ message: "Account updated" });
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Database update failed" });
  }
});

// Delete an account
app.delete("/api/account/:id", async (req, res) => {
  try {
    const db = await getDB();
    const [result] = await db.query("DELETE FROM account WHERE id = ?", [req.params.id]);
    if ((result as any).affectedRows === 0) {
      return res.status(404).json({ error: "Account not found" });
    }
    res.json({ message: "Account deleted" });
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Database delete failed" });
  }
});

// ---- Start server ----
app.listen(process.env.PORT || 8080, () => {
  console.log("Backend running on port " + (process.env.PORT || 8080));
});
