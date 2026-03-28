const jwt = require("jsonwebtoken");
const checkToken = (req, res, next) => {
  try {
    const jwtToken = req.headers.authorization;
    console.log("jwtToken:", jwtToken);
    if (!jwtToken) {
      return res.status(401).json({ message: "Unauthorized, Token Missing" });
    }
    const decoded = jwt.verify(jwtToken, "SECRET_KEY");
    console.log("decoded:", decoded);
    return decoded
  } catch (error) {
    next(error);
  }
};
module.exports = checkToken;