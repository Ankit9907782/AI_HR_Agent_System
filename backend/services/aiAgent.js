import { GoogleGenAI } from "@google/genai";
import { tools } from "./tools.js";
import { toolHandlers } from "./toolHandlers.js";
import JobDescription from "../models/JobDescription.js";
import Candidate from "../models/Candidate.js";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Clean JSON (in case Gemini sends ```json)
function cleanJSON(str) {
  return str.replace(/```json/g, "").replace(/```/g, "").trim();
}

export async function runAgent(candidateId) {
  console.log("\n🔥 AI AGENT STARTED");

  const candidate = await Candidate.findById(candidateId);
  const jd = await JobDescription.findOne();

  if (!candidate) return console.log("❌ Candidate not found");
  if (!jd) return console.log("❌ Job Description not found");

  console.log("📌 Candidate:", candidate.name);

  // -------------------------------------------------------------
  // STEP 1: Extract Skills (if not exists)
  // -------------------------------------------------------------
  if (!candidate.extractedSkills || candidate.extractedSkills.length === 0) {
    console.log("🧠 Extracting skills using Gemini...");

    const skillRes = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Extract ONLY technical skills from this resume. 
Return ONLY JSON array. Example: ["JavaScript","Node"].

Resume:
${candidate.resumeText}`
            }
          ]
        }
      ]
    });

    const raw = skillRes.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
    let extracted = [];

    try {
      extracted = JSON.parse(cleanJSON(raw));
    } catch (e) {
      console.log("⚠ Skill JSON parse error:", raw);
    }

    await Candidate.findByIdAndUpdate(candidateId, {
      extractedSkills: extracted
    });

    candidate.extractedSkills = extracted;
    console.log("✨ Extracted Skills:", extracted);
  }

  // Calculate match %
  const required = jd.requiredSkills.map(s => s.toLowerCase());
  const got = candidate.extractedSkills.map(s => s.toLowerCase());
  const matchCount = required.filter(r => got.includes(r)).length;
  const matchPercent = Math.round((matchCount / required.length) * 100);

  console.log(`📊 Match Score: ${matchPercent}%`);
 
  // -------------------------------------------------------------
  // STEP 2: AI MULTI-STEP AGENT FLOW (MAX 3 STEPS)
  // schedule_zoom → update_candidate → sendSelectionEmail
  // OR sendRejectionEmail directly
  // -------------------------------------------------------------

  let history = [];

  // Insert main context
  history.push({
    role: "user",
    parts: [
      {
        text: `
You are an expert HR Automation Agent.

Candidate Info:
- id: ${candidateId}
- name: ${candidate.name}
- email: ${candidate.email}
- skills: ${JSON.stringify(candidate.extractedSkills)}

Job Skills: ${JSON.stringify(jd.requiredSkills)}


TOOLS YOU CAN USE:
1. schedule_zoom
2. update_candidate
3. sendSelectionEmail
4. sendRejectionEmail
5. send_email



RULES:
✔ If matchPercent < 50:
   1. Call "update_candidate" → status="rejected"
   2. Call "sendRejectionEmail"
   Then STOP.
✔ If matchPercent ≥ 50 → Perform EXACT SEQUENCE:
   Step 1 → schedule_zoom
   Step 2 → update_candidate (store zoomLink + score + status = "scheduled")
   Step 3 → sendSelectionEmail (store zoomLink)

⚠ You MUST call tools in correct order.  
⚠ After final tool, STOP calling tools.  
⚠ NEVER return plain text. Only functionCall.`
      }
    ]
  });

  // Maximum 3 steps
  for (let step = 1; step <= 3; step++) {

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: history,
      config: {
        systemInstruction: "Always call tools. No text.",
        tools
      }
    });

    console.log(`\n🤖 STEP ${step} AI RAW RESPONSE:`);
    console.log(JSON.stringify(result, null, 2));

    const call = result.functionCalls?.[0];
    if (!call) {
      console.log("✅ No more tools. Agent finished.");
      return;
    }

    console.log(`🔧 AI selected tool: ${call.name}`);

    // Execute tool
    const handler = toolHandlers[call.name];
    if (!handler) {
      console.log("❌ Unknown tool:", call.name);
      return;
    }

    const output = await handler(call.args);
    console.log("📤 Tool Output:", output);

    // Push tool call + response to history
    history.push({ role: "model", parts: [{ functionCall: call }] });
    history.push({
      role: "user",
      parts: [
        {
          functionResponse: {
            name: call.name,
            response: output
          }
        }
      ]
    });
  }

  console.log("🟢 Agent completed max steps and stopped.");
}
