import User from "../models/User.js";

const adminMiddleware = async (req, res, next) => {
  const user = await User.findById(req.user.id);
  if (user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

export default adminMiddleware;