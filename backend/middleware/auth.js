const jwt = require("jsonwebtoken");
const authvarify = async (req, res, next) => {
  try {
    let token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Access denied. No token provided.",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
   
    req.user = decoded;
    req.token = token;
    next();
  } catch (error) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        error: "Token expired. Please login again.",
      });
    }

    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        error: "Invalid token.",
      });
    }

    res.status(500).json({
      success: false,
      error: "Authentication failed.",
    });
  }
};
module.exports = { authvarify };
