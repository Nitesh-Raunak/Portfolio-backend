import express from "express";
import { saveMessage, getMessages } from "../controllers/contactController.js";

const router = express.Router();

// Public: submit a message
router.post("/", saveMessage);

// Protected: view messages (requires x-admin-secret header)
router.get("/", (req, res, next) => {
  const secret = req.headers["x-admin-secret"];
  if (!secret || secret !== process.env.ADMIN_SECRET) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  next();
}, getMessages);

export default router;





