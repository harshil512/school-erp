const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register School + Admin
exports.registerSchool = async (req, res) => {
  const { school_name, email, password } = req.body;

  try {
    // 1. School create
    const schoolQuery = "INSERT INTO schools (name, email, plan) VALUES (?, ?, ?)";
    db.query(schoolQuery, [school_name, email, "basic"], async (err, result) => {
      if (err) return res.status(500).json(err);

      const schoolId = result.insertId;

      // 2. Password hash
      const hashedPassword = await bcrypt.hash(password, 10);

      // 3. Admin user create
      const userQuery = `
        INSERT INTO users (school_id, name, email, password, role)
        VALUES (?, ?, ?, ?, 'admin')
      `;

      db.query(userQuery, [schoolId, school_name, email, hashedPassword], (err2) => {
        if (err2) return res.status(500).json(err2);

        res.json({ message: "School Registered Successfully 🚀" });
      });
    });

  } catch (error) {
    res.status(500).json(error);
  }
};