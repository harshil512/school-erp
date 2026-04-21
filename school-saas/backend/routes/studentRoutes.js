const express = require("express");
const router = express.Router();

const { addStudent, getStudents } = require("../controllers/studentController");
const { verifyToken, checkRole } = require("../middleware/authMiddleware");

// ➕ Add student (admin only)
router.post("/students", verifyToken, checkRole("admin"), addStudent);

// 📋 Get students
router.get("/students", verifyToken, getStudents);

module.exports = router;