const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// Save message
router.post("/", async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.status(201).json({ message: "Message saved" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save message" });
  }
});

// Get all messages (Admin use)
router.get("/", async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages);
});

module.exports = router;
