import sqlite3 from "sqlite3";
sqlite3.verbose();

const db = new sqlite3.Database("./sqlite", (err) => {
  if (err) {
    console.error("Error connecting to database:", err.message);
  } else {
    console.log(`Connected to SQLite`);
  }
});

// Create table if not exists
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    location TEXT,
    image TEXT,
    type TEXT,
    createdAt TEXT DEFAULT (datetime('now'))
  )`);
});

export default db;
