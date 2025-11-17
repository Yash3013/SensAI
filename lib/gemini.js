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

  if (!apiKey.startsWith("AI")) {
    console.warn(
      "GEMINI_API_KEY format may be incorrect. Expected to start with 'AI'."
    );
  }

  if (!cachedModel) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      cachedModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      console.log("Gemini model initialized successfully");
    } catch (error) {
      console.error("Failed to initialize Gemini model:", error.message);
      return null;
    }
  }

  return cachedModel;
}

