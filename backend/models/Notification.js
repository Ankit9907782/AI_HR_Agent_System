import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    message: String,
    type: {
      type: String,
      enum: ["new_candidate", "shortlisted", "rejected", "interview"],
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
