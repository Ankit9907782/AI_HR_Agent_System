import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const api = axios.create({ baseURL: API_BASE });

export async function uploadCandidate(formData) {
  return api.post("/candidates/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
}

export async function listCandidates() {
  return api.get("/candidates/");
}

export async function chatAgent(message) {
  return api.post("/chat/chat", { message });
}

export async function runAgentForId(id) {
  return api.get(`/chat/run/${id}`);
}

export async function getCandidate(id) {
  return api.get(`/candidates/${id}`);
}
