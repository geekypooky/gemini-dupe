import { GoogleGenAI } from '@google/genai';
import readline from 'readline';
import fs from 'fs';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("Please set the GEMINI_API_KEY environment variable.");
  process.exit(1);
}

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function main() {
  const ai = new GoogleGenAI({ apiKey });

  rl.question("Enter your prompt: ", async (userInput) => {
    try {
      const result = await ai.generateText({
        model: "gemini-1.5-flash",
        prompt: userInput,
        temperature: 0.7,
        maxOutputTokens: 500,
      });

      const outputText = result.text;
      console.log("\n=== Gemini Response ===");
      console.log(outputText);

      fs.writeFileSync('gemini_output.txt', outputText, 'utf8');
      console.log("\nResponse exported to gemini_output.txt");

    } catch (error) {
      console.error("Error:", error);
    } finally {
      rl.close();
    }
  });
}

main();
