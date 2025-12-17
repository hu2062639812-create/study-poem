import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getGeminiExplanation = async (poemTitle: string, query: string): Promise<string> => {
  if (!ai) return "AI services are currently unavailable (API Key missing).";

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are an expert Chinese Literature tutor for an English speaker.
      The user is studying the poem "${poemTitle}".
      User Question: "${query}"
      
      Provide a concise, helpful, and encouraging explanation suitable for a beginner. 
      Limit response to 2 paragraphs.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "I couldn't generate an explanation at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while consulting the wise scholars.";
  }
};