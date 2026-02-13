import express from "express";
import { runAgent } from "../services/aiAgent.js";
import { chatWithAI } from "../services/chatAgent.js";
const router = express.Router();

// Run automation on candidate
router.get("/run/:id", async (req, res) => {
  await runAgent(req.params.id);
  res.json({ message: "AI agent executed" });
});

// Chat with AI
router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const reply = await chatWithAI(message); // your AI function

    // Send proper JSON
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "AI service error" });
  }
});



export default router;
