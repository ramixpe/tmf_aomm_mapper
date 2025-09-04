
import { GoogleGenAI } from "@google/genai";
import type { UseCaseInput, AOMMAnalysisResult } from '../types';
import { PROMPT_TEMPLATE, RESPONSE_JSON_SCHEMA } from '../constants';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function formatPrompt(input: UseCaseInput): string {
  return PROMPT_TEMPLATE
    .replace('{useCaseName}', input.name)
    .replace('{domain}', input.domain)
    .replace('{description}', input.description);
}

export const analyzeUseCase = async (input: UseCaseInput): Promise<AOMMAnalysisResult> => {
  const prompt = formatPrompt(input);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_JSON_SCHEMA,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as AOMMAnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get analysis from AI: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the AI service.");
  }
};
