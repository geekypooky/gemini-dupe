import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(cors());
app.use(express.json());

// Make sure your GEMINI_API_KEY is set in PowerShell:
// $env:GEMINI_API_KEY="YOUR_REAL_API_KEY_HERE"
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("Please set GEMINI_API_KEY");
  process.exit(1);
}

// Initialize GoogleGenAI
const ai = new GoogleGenAI({ apiKey });

app.post("/chat", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || prompt.trim() === "") {
    return res.status(400).json({ response: "Prompt cannot be empty" });
  }

  try {
    // Use generateText (simplest working method in v1.15.0)
    const result = await ai.generateText({
      model: "gemini-1.5-flash",
      prompt: prompt,
      temperature: 0.7,
      maxOutputTokens: 500,
    });

    console.log("AI Response:", result.text); // debug
    res.json({ response: result.text });
  } catch (err) {
    console.error("AI SDK Error:", err);
    res.status(500).json({ response: "Error generating response" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
