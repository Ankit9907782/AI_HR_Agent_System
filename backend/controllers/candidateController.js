import fs from "fs";
import path from "path";

import Candidate from "../models/Candidate.js";
import { extractResume } from "../services/resumeExtractor.js";
import JobDescription from "../models/JobDescription.js";
import { runAgent } from "../services/aiAgent.js";
import Notification from "../models/Notification.js";
import { io } from "../server.js";

export async function uploadCandidate(req, res) {
  const { name, email } = req.body;

  if (!req.file) {
    return res.status(400).json({ error: "Resume file missing" });
  }

  console.log("📥 Resume received from:", name);

  const resumeText = await extractResume(req.file.buffer);

    // Save file to uploads folder
  const uploadsDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
  }

  const fileName = Date.now() + "-" + req.file.originalname;
  const filePath = path.join(uploadsDir, fileName);
  fs.writeFileSync(filePath, req.file.buffer);

   // Store the path that frontend can use
  const resumePath = `/uploads/${fileName}`;

  const candidate = await Candidate.create({
    name,
    email,
    resumeText,
    resumePath,
    extractedSkills: [],
    status: "pending",
  });
  
    const notification = await Notification.create({
    message: `New candidate joined: ${candidate.name}`,
    type: "new_candidate",
  });

  // 🔥 Emit real-time notification
  io.emit("new_notification", notification);
  
  // AUTO CREATE JD IF NOT EXISTS
  let jd = await JobDescription.findOne();
  if (!jd) {
    jd = await JobDescription.create({
      title: "Full Stack Developer",
      requiredSkills: ["JavaScript", "React", "Node.js", "MongoDB", "APIs"],
    });
    console.log("📝 Default JD created");
  }

  console.log("🚀 Sending candidate to AI Agent...");
  runAgent(candidate._id); // background
  console.log("🤖 AI Agent triggered!");

  res.json({
    success: true,
    message: "Candidate received",
    candidate,
  });
}

export async function listCandidates (req, res) {
  const list = await Candidate.find().sort({ createdAt: -1 });
  res.json({ candidates: list }); 
};


// controllers/candidateController.js
export async function getCandidate(req, res) {
  try {
    const { id } = req.params;
    const candidate = await Candidate.findById(id);

    if (!candidate) {
      return res.status(404).json({ error: "Candidate not found" });
    }

    res.json({
      success: true,
      candidate,
      zoomLink: candidate.zoomLink || "Not Applicable",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
