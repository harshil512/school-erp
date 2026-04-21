const Student = require("../models/Student");

// ➕ Add Student
exports.addStudent = (req, res) => {
  const { name, class: studentClass } = req.body;

  const school_id = req.user.school_id; // 🔥 SaaS

  Student.create(
    { school_id, name, class: studentClass },
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Student Added ✅" });
    }
  );
};

// 📋 Get Students
exports.getStudents = (req, res) => {
  const school_id = req.user.school_id; // 🔥 SaaS

  Student.getAll(school_id, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};