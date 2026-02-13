import JobDescription from "../models/JobDescription.js";

export async function autoCreateJD() {
  try {
    // check if jd exists
    let jd = await JobDescription.findOne();

    if (!jd) {
      jd = await JobDescription.create({
        title: "Full Stack Developer",
        requiredSkills: [
          "JavaScript",
          "React",
          "Node.js",
          "MongoDB",
          "REST API",
          "HTML",
          "CSS",
          "Git",
          "GitHub"
        ]
      });

      console.log("JD CREATED:", jd._id);
    } else {
      console.log("JD ALREADY EXISTS:", jd._id);
    }
  } catch (err) {
    console.error("JD INIT ERROR:", err);
  }
}
