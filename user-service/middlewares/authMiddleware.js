const jwt = require("jsonwebtoken");

const authenticateToken = async (req, res, next) => {
  const token = req.cookies.auth;

  if (token == null) {
    return res.status(401).json({ errors: [{ msg: "Unauthorized" }] });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ errors: [{ msg: "Unauthorized" }] });
    }

    req.JWTUser = user;
    next();
  });
};

const isAdmin = async (req, res,next) => {
  if (!req.JWTUser) {
    return res.status(401).json({ errors: [{ msg: "Unauthorized" }] });
  } else if (!req.JWTUser.isAdmin) {
    return res.status(403).json({ errors: [{ msg: "Unauthorized" }] });
  }
  next()
};

module.exports = { authenticateToken, isAdmin };
