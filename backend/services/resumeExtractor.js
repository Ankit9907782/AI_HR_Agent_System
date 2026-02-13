import { createRequire } from "module";
const require = createRequire(import.meta.url);

const pdf = require("pdf-parse"); // This will now be a function

export async function extractResume(buffer) {
  try {
    const result = await pdf(buffer);
    return result.text || "";
  } catch (err) {
    console.error("PDF parsing failed:", err);
    return "";
  }
}






