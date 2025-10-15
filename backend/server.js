import express from "express";
import multer from "multer";
import dotenv from "dotenv";
import cors from "cors";
import { analyzeFileMock } from "./llm.js";

dotenv.config();
const app = express();
app.use(cors()); // dev: allow all origins
const upload = multer({ storage: multer.memoryStorage() });
const PORT = Number(process.env.PORT) || 4000;
const HOST = "127.0.0.1";

app.post("/api/review", upload.array("files"), async (req, res) => {
  try {
    const files = (req.files || []).map(f => ({ name: f.originalname, text: f.buffer.toString() }));
    const reports = [];
    for (const file of files) {
      const report = await analyzeFileMock(file.name, file.text);
      reports.push(report);
    }
    res.json({ reports });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed" });
  }
});

app.get("/", (req, res) => res.send("Code Review Assistant backend (mock) is running."));

const server = app.listen(PORT, HOST, () => {
  const addr = server.address();
  console.log(` Server running on http://${addr.address}:${addr.port}`);
});
