import { GoogleGenerativeAI } from "@google/generative-ai";

let cachedModel = null;

export function getGeminiModel() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error(
      "GEMINI_API_KEY is missing. Add it to your environment to enable AI features."
    );
    return null;
  }

  if (!cachedModel) {
    const genAI = new GoogleGenerativeAI(apiKey);
    cachedModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  return cachedModel;
}

