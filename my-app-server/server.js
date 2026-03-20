const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
const db = require("./db_pool");

// ==================
// 🔧 Middleware
// ==================
app.use(cors());
app.use(express.json());

// ==================
// 📸 Upload Config
// ==================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// เปิดให้เข้าถึงรูป
app.use("/uploads", express.static("uploads"));

// ==================
// 🔐 LOGIN
// ==================
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE username=? AND password=?",
      [username, password]
    );

    if (rows.length > 0) {
      res.json({ success: true, user: rows[0] });
    } else {
      res.json({ success: false });
    }
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json(err);
  }
});

// ==================
// 📥 GET Students
// ==================
app.get("/students", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students");
    res.json(rows);
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).json(err);
  }
});

// ==================
// ➕ ADD Student
// ==================
app.post("/students", upload.single("image"), async (req, res) => {
  try {
    const { name, student_id, year, gender, age } = req.body;

    const image = req.file ? req.file.filename : null;

    await db.query(
      "INSERT INTO students (name, student_id, year, gender, age, image) VALUES (?, ?, ?, ?, ?, ?)",
      [name, student_id, year, gender, age, image]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("POST ERROR:", err);
    res.status(500).json(err);
  }
});

// ==================
// ✏️ UPDATE Student
// ==================
app.put("/students/:id", upload.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, student_id, year, gender, age } = req.body;

    let image = null;
    if (req.file) {
      image = req.file.filename;
    }

    if (image) {
      await db.query(
        "UPDATE students SET name=?, student_id=?, year=?, gender=?, age=?, image=? WHERE id=?",
        [name, student_id, year, gender, age, image, id]
      );
    } else {
      await db.query(
        "UPDATE students SET name=?, student_id=?, year=?, gender=?, age=? WHERE id=?",
        [name, student_id, year, gender, age, id]
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.error("PUT ERROR:", err);
    res.status(500).json(err);
  }
});

// ==================
// ❌ DELETE Student
// ==================
app.delete("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM students WHERE id=?", [id]);

    res.json({ success: true });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json(err);
  }
});

// ==================
// 🚀 START SERVER
// ==================
app.listen(3001, () => {
  console.log("🚀 Server running on http://localhost:3001");
});