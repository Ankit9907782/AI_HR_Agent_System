import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: String,
  requiredSkills: Array
});

export default mongoose.model("JobDescription", jobSchema);
