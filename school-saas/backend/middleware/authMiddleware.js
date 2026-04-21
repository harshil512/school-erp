const jwt = require("jsonwebtoken");

// 🔐 Token Verify
exports.verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ msg: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // 🔥 SaaS data attach

    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

// 🔐 Role Check
exports.checkRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ msg: "Access Denied" });
    }
    next();
  };
};