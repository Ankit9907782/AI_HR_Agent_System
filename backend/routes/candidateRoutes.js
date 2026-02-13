import express from "express";
import multer from "multer";
import { getCandidate, listCandidates, uploadCandidate } from "../controllers/candidateController.js";


const router = express.Router();



const upload = multer({ storage: multer.memoryStorage() });


router.post("/upload", upload.single("resume"), uploadCandidate);
router.get("/", listCandidates);
// routes/candidateRoutes.js
router.get("/:id", getCandidate);


export default router;
