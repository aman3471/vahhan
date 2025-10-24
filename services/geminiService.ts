
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we assume the key is present.
  console.warn("API_KEY environment variable not set. Gemini features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateRideDescription = async (driverName: string, vehicle: string): Promise<string> => {
  if (!API_KEY) {
    return `Meet your driver, ${driverName}, arriving in a ${vehicle}.`;
  }

  const prompt = `Create a short, fun, and quirky one-sentence description for a ride-hailing app driver named ${driverName} who drives a ${vehicle}. Make it sound friendly and safe. For example: 'Your driver, Ramesh, is known for his philosophical talks and smooth cornering. Your chariot: a trusty Pulsar 150.' Do not use markdown or special formatting. Just return the text.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
       config: { thinkingConfig: { thinkingBudget: 0 } }
    });
    
    // Using response.text directly as per guidelines
    const text = response.text;

    if (text) {
      return text.trim();
    } else {
      return `Meet your driver, ${driverName}, arriving in a ${vehicle}. Enjoy your ride!`;
    }
  } catch (error) {
    console.error("Error generating ride description:", error);
    // Fallback description in case of an API error
    return `Your friendly driver ${driverName} is on the way with their ${vehicle}.`;
  }
};
