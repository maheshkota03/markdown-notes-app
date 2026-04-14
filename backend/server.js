const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// GET notes
app.get("/notes", (req, res) => {
  db.query("SELECT * FROM notes", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// CREATE note
app.post("/notes", (req, res) => {
  const { content } = req.body;

  db.query(
    "INSERT INTO notes (content) VALUES (?)",
    [content],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Note saved" });
    }
  );
});
// UPDATE note
app.put("/notes/:id", (req, res) => {
  const { content } = req.body;

  db.query(
    "UPDATE notes SET content=? WHERE id=?",
    [content, req.params.id],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Updated" });
    }
  );
});

// DELETE note
app.delete("/notes/:id", (req, res) => {
  db.query(
    "DELETE FROM notes WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Deleted" });
    }
  );
});

app.listen(5000, () => console.log("Server running on port 5000"));