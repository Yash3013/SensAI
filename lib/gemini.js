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
      // Use gemini-pro which is stable and widely supported
      // Can be overridden with GEMINI_MODEL env var (e.g., gemini-1.5-pro)
      const modelName = process.env.GEMINI_MODEL || "gemini-pro";
      cachedModel = genAI.getGenerativeModel({ model: modelName });
      console.log(`Gemini model "${modelName}" initialized successfully`);
    } catch (error) {
      console.error("Failed to initialize Gemini model:", error.message);
      return null;
    }
  }

  return cachedModel;
}

