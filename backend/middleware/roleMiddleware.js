const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admins only access" });
  }
  next();
};

module.exports = { adminOnly };