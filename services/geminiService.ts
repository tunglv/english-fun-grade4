
import { GoogleGenAI, Type } from "@google/genai";
import { Question, Difficulty } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuiz = async (unitTitle: string, topics: string[]): Promise<Question[]> => {
  const prompt = `Create a 5-question English quiz for a 4th-grade student (approx 10 years old) about the topic: "${unitTitle}". 
  The subtopics are: ${topics.join(", ")}. 
  The questions should be simple, clear, and use common vocabulary for this age.
  Include multiple choice questions with 4 options.
  Explain why the answer is correct in simple English for a child.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            text: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            correctAnswer: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
            explanation: { type: Type.STRING }
          },
          required: ["id", "text", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse quiz response", e);
    return [];
  }
};

export const getTutorResponse = async (userMessage: string, history: {role: string, content: string}[]): Promise<string> => {
  const contents = [
    ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
    { role: 'user', parts: [{ text: userMessage }] }
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents as any,
    config: {
      systemInstruction: "You are 'Bunny', a friendly and encouraging English tutor for Vietnamese 4th-grade students. Your name is Bunny. You explain things simply using easy English. Sometimes you can use a bit of Vietnamese to help them understand difficult words. Always be positive and use emojis! Keep responses short (under 3 sentences).",
      temperature: 0.7,
    }
  });

  return response.text || "I'm sorry, I couldn't understand that. Can you say it again?";
};
