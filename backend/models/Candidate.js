import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  resumePath: String,
  resumeText: String,
  extractedSkills: Array,
  score: Number,
  status: {
    type: String,
    default: "pending" // pending | shortlisted | rejected
  },
  zoomLink: String
});

export default mongoose.model("Candidate", candidateSchema);
