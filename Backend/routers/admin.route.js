import express from "express";
const router = express.Router();
import authMiddleware from "../Middleware/Auth.middleware.js";

router.use(authMiddleware);

router.get("/", (req, res) => {
  res.send("Hello from admin route");
});

router.get("/profile", (req, res) => {
  res.send("Hello from admin profile route");
});

export default router;
