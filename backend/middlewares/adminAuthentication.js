import { verifyRefreshToken } from "../services/tokenService.js";

const adminAuthentication = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Access denied. Token missing." });
    }

    const decoded = verifyRefreshToken(token);
    req.admin = decoded; // store admin details in request

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

export default adminAuthentication;
