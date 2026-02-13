import Candidate from "../models/Candidate.js";
import { sendEmail } from "./emailService.js";
import { scheduleZoom } from "./zoomService.js";
import mongoose from "mongoose";

export const toolHandlers = {
  // Update candidate document - accepts either id (ObjectId) or candidateEmail
  async update_candidate({ id, candidateEmail, status, score, zoomLink }) {
    let candidate;

    // If id looks like an ObjectId, use it. Otherwise try to find by email.
    if (id) {
      try {
        if (mongoose.Types.ObjectId.isValid(id)) {
          candidate = await Candidate.findByIdAndUpdate(
            id,
            { status, score, zoomLink },
            { new: true }
          );
        } else {
          // id provided but not a valid ObjectId — try treat as email
          candidate = await Candidate.findOneAndUpdate(
            { email: id },
            { status, score, zoomLink },
            { new: true }
          );
        }
      } catch (err) {
        throw err;
      }
    } else if (candidateEmail) {
      candidate = await Candidate.findOneAndUpdate(
        { email: candidateEmail },
        { status, score, zoomLink },
        { new: true }
      );
    } else {
      throw new Error("update_candidate requires id or candidateEmail");
    }

    if (!candidate) {
      return { error: "Candidate not found" };
    }
    return candidate;
  },

  // Generic email tool used by AI
  async send_email({ to, subject, message }) {
    return await sendEmail(to, subject, message);
  },

  // Schedule zoom interview call
  async schedule_zoom({ email, interviewTime }) {
    // Create meeting
    const link = await scheduleZoom(email, interviewTime);

    // Optionally update candidate by email (safe)
    try {
      await Candidate.findOneAndUpdate(
        { email },
        { status: "scheduled", zoomLink: link },
        { new: true }
      );
    } catch (e) {
      // non-fatal
      console.warn("Warning: could not update candidate after scheduling zoom", e);
    }

    return { zoomLink: link };
    
  },

  // NEW: AI uses this to reject candidate
  async sendRejectionEmail({ candidateName, candidateEmail }) {
    const subject = "Application Update";
    const message = `Hello ${candidateName},\n\nThank you for applying. Unfortunately, you were not shortlisted.\n\nBest wishes,\nHR Team`;

    return await sendEmail(candidateEmail, subject, message);
  },

  // NEW: AI uses this to accept candidate
  async sendSelectionEmail({ candidateName, candidateEmail }) {
    const subject = "Congratulations! You're Selected";
    const message = `Hi ${candidateName},\n\nYou are shortlisted for the interview round!\n\nJoin the interview on time\n\nWe will send you further instructions soon.\n\nRegards,\nHR Team`;

    return await sendEmail(candidateEmail, subject, message);
  }
};
