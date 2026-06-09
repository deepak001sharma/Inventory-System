import express from "express";
import { chatWithBot } from "../controllers/chatbot.controller.js";

console.log("Setting up chatbot routes...");

const router = express.Router();

router.get("/abc", (req, res) => {
  res.json({ message: "Chatbot route working" });
});

router.post("/", chatWithBot);

export default router;