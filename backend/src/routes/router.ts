import express from "express";
import db from "../db/database";

const router = express.Router();

/**
 * GET /records
 * Fetch all records
 */
router.get("/records", (req, res) => {
  db.all("SELECT * FROM records", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(rows);
  });
});

/**
 * GET /records/:id
 * Fetch a specific record by ID
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM records WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Record not found" });
    res.status(200).json(row);
  });
});

/**
 * POST /records
 * Add a new record
 */
router.post("/add", (req, res) => {
  const { title, description, location, image, type } = req.body;

  if (!title || !description || !location || !type) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  db.run(
    "INSERT INTO records (title, description, location, image, type, createdAt) VALUES (?, ?, ?, ?, ?, ?)",
    [title, description, location, image, type, new Date().toISOString()],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
});

/**
 * PUT /records/:id
 * Update a record
 */
router.put("/edit/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, location, image, type } = req.body;

  db.run(
    `UPDATE records
     SET title = ?, description = ?, location = ?, image = ?, type = ?
     WHERE id = ?`,
    [title, description, location, image, type, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0)
        return res.status(404).json({ error: "Record not found" });
      res.status(200).json({ message: "Record updated successfully" });
    }
  );
});

/**
 * DELETE /records/:id
 * Delete a record
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM records WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ error: "Record not found" });
    res.status(200).json({ message: "Record deleted successfully" });
  });
});

export default router;
