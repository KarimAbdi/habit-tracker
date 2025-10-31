
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getMotivationalQuote = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Generate a short, powerful, and inspiring motivational quote about building habits or maintaining consistency. The quote should be one sentence.',
      config: {
        temperature: 0.9,
        maxOutputTokens: 50,
      }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    // Provide a fallback quote in case of an API error
    return "The secret of your future is hidden in your daily routine.";
  }
};
