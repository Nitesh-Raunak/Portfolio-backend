import express from "express";
import { saveMessage,getMessages } from "../controllers/contactController.js";

const router = express.Router();

// Save a message
router.post("/", saveMessage);

// Get all messages
router.get("/", getMessages);

export default router;





