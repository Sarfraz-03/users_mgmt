require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
// const bodyParser = require("body-parser");
const path = require("path");
const bcrypt = require("bcryptjs");   


const app = express();
// app.use(bodyParser.json());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serve index.html & css

const db = require("./db"); // 



// ================== CRUD ROUTES ==================

//CREATE
app.post("/api/users", async (req, res) => {
  const { name, email, password } = req.body;

  const nameRegex = /^[a-zA-Z]+$/;
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{6,}$/;

  // Validations
  if (!nameRegex.test(name)) {
    return res.status(400).send("Invalid name format. Only letters are allowed.");
  }
  if (!emailRegex.test(email)) {
    return res.status(400).send("Invalid email format.");
  }
  if (!passwordRegex.test(password)) {
    return res.status(400).send("Password must be at least 6 characters and include a letter, a number, and a special symbol.");
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    //  Insert into DB
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, hashedPassword], (err, result) => {
      if (err) {
        return res.status(500).send("Database error: " + err.sqlMessage);
      }
      res.send("User added successfully!");
    });
  } catch (err) {
    res.status(500).send("Error hashing password.");
  }
});



//  READ ALL
app.get("/api/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) {
      console.error("DB Read Error:", err);
      return res.status(500).send(err);
    }
    // console.log("Fetched users:", results);
    res.json(results);
  });
});

//  DELETE
app.delete("/api/users/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("User deleted successfully!");
  });
});

//  Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
