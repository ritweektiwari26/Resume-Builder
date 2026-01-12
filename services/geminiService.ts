
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeResume = async (resumeText: string, jobTarget?: string): Promise<AnalysisResult> => {
  const prompt = `Analyze the following resume text. ${jobTarget ? `Target Job: ${jobTarget}` : ""} Provide a score out of 100, a brief summary, top strengths, areas for improvement, and actionable recommendations.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt + "\n\nResume Text:\n" + resumeText,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          summary: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["score", "summary", "strengths", "weaknesses", "recommendations"],
      },
    },
  });

  return JSON.parse(response.text || "{}") as AnalysisResult;
};

export const generateJobDescription = async (title: string, company: string, requirements: string): Promise<string> => {
  const prompt = `Write a professional, engaging job description for a ${title} position at ${company}. Requirements: ${requirements}. Include sections for About Us, Responsibilities, and Qualifications.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text || "Failed to generate job description.";
};
