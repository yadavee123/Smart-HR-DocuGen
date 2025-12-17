import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  // Safe check for environment variable
  const apiKey = process.env.API_KEY || '';
  if (!apiKey) {
    console.warn("API_KEY is not set in process.env");
  }
  return new GoogleGenAI({ apiKey });
};

export const polishDocumentWithAI = async (
  currentContent: string, 
  tone: 'professional' | 'welcoming' | 'strict'
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    const prompt = `
      You are an expert HR Assistant. 
      Rewrite the following HR document content to have a more "${tone}" tone.
      Maintain all specific details like names, dates, amounts, and company names exactly as they are.
      Do not add markdown formatting or code blocks. Just return the plain text of the letter.
      
      Original Content:
      ${currentContent}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || currentContent;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to polish document with AI.");
  }
};
