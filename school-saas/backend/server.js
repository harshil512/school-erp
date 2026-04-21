const express = require("express");
const app = express();
require("dotenv").config();

app.use(express.json());

// ✅ Routes import
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

// ✅ Routes use
app.use("/api/auth", authRoutes);
app.use("/api", studentRoutes);

// ✅ Server start (always last)
app.listen(5000, () => {
  console.log("Server running 🚀");
});