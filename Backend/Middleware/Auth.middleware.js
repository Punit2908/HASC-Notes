const authMiddleware = (req, res, next) => {
  console.log("Auth middleware");
  next();
};

export default authMiddleware;
