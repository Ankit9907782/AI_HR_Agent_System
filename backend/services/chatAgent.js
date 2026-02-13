import { GoogleGenAI } from "@google/genai";
import Candidate from "../models/Candidate.js";
import JobDescription from "../models/JobDescription.js";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});


// Clean Gemini JSON
function clean(str) {
  return str.replace(/```json/g, "").replace(/```/g, "").trim();
}


// ---------------------------------------------------------
// MAIN CHAT AGENT
// ---------------------------------------------------------
export async function chatWithAI(message) {
  console.log("\n💬 HR Chat Query:", message);

  const allCandidates = await Candidate.find();
  const jd = await JobDescription.findOne();

  if (!jd) return "No Job Description found.";
  if (!allCandidates || allCandidates.length === 0) return "No candidates found.";

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `
You are an HR assistant AI Agent.
You know EVERYTHING about candidates and job requirements.

Here is the Job Description:
${JSON.stringify(jd, null, 2)}

Here are all candidates:
${JSON.stringify(allCandidates, null, 2)}

User Question:
"${message}"

Answer clearly and professionally. DO NOT invent data.  
If the question is related to skills, match based on extractedSkills.  
If asked for best candidate → calculate match %.

Match Formula:
match = (skills_matched / requiredSkills.length) * 100

TOOLS YOU CAN USE:
1. schedule_zoom
2. update_candidate
3. sendSelectionEmail
4. sendRejectionEmail
5. send_email

please use this above tools when user said 

Always return human-friendly text.
`
          }
        ]
      }
    ]
  });

  const output = response.candidates?.[0]?.content?.parts?.[0]?.text || "";

  return clean(output);
}
// chatWithAI("who are you")