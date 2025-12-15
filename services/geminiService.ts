import { GoogleGenAI, Type } from "@google/genai";
import { Cake } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCakeRecommendation = async (
  query: string,
  availableCakes: Cake[]
): Promise<{ recommendation: string; cakeIds: string[] }> => {
  try {
    const cakeListString = availableCakes
      .map((c) => `${c.id}: ${c.name} (${c.description}) - Price: KES ${c.price}`)
      .join('\n');

    const systemInstruction = `
      You are 'Tamasha', the AI concierge for a high-end cake shop in Kenya called Tamasha Cakes.
      Your tone is elegant, helpful, and slightly festive.
      You have access to the following list of cakes:
      ${cakeListString}

      User Query: "${query}"

      Task: Recommend 1-2 cakes from the list that best fit the user's needs.
      Explain why in 2-3 sentences.
      If the query is unrelated to cakes, polite redirect them to our menu.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: {
              type: Type.STRING,
              description: "The friendly, elegant recommendation text.",
            },
            cakeIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of matching Cake IDs found in the text.",
            },
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return {
      recommendation: "I'm having a little trouble connecting to the bakery mind right now. Please browse our exquisite collection below!",
      cakeIds: []
    };
  }
};