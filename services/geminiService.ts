import { GoogleGenAI, Type } from "@google/genai";
import { Idea, OptimizationResult } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

export const generateScript = async (topic: string, length: string, style: string, modelName: string): Promise<string> => {
  const prompt = `
    You are an expert YouTube scriptwriter. Your task is to generate a complete, engaging video script.

    **Video Topic:** ${topic}
    **Desired Video Length:** Approximately ${length}
    **Content Style:** ${style}

    Please provide a script that includes:
    1.  A compelling hook to grab the viewer's attention in the first 15 seconds.
    2.  An introduction to the topic.
    3.  The main content, broken down into logical sections or talking points.
    4.  A clear conclusion summarizing the key points.
    5.  A call-to-action (e.g., "like, comment, and subscribe").

    Format the output clearly with headings for each section (e.g., "Hook", "Intro", "Main Content", "Outro").
  `;

  try {
    const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error generating script:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
};


export const generateIdeas = async (niche: string): Promise<Idea[]> => {
    const prompt = `
        Generate 3 innovative and potentially viral YouTube video ideas for the following niche: "${niche}".
        For each idea, provide a catchy title, a brief description, and a "Magic Score" from 80 to 100, where a higher score indicates higher viral potential.
    `;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        ideas: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    magicScore: { type: Type.INTEGER }
                                },
                                required: ["title", "description", "magicScore"]
                            }
                        }
                    }
                }
            }
        });

        const jsonResponse = JSON.parse(response.text);
        return jsonResponse.ideas || [];

    } catch (error) {
        console.error("Error generating ideas:", error);
        throw new Error("Failed to communicate with the AI model for idea generation.");
    }
};


export const generateOptimization = async (videoTopic: string): Promise<OptimizationResult> => {
    const prompt = `
        You are a YouTube SEO expert. Analyze the following video topic and generate an optimized title, description, and a list of relevant tags to maximize its discoverability and click-through rate.

        **Video Topic:** ${videoTopic}

        Provide a response with one compelling title, a well-structured description (around 2-3 paragraphs) including relevant keywords, and a list of 10-15 relevant tags.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        tags: { 
                            type: Type.ARRAY,
                            items: {
                                type: Type.STRING
                            }
                        }
                    },
                    required: ["title", "description", "tags"]
                }
            }
        });
        
        return JSON.parse(response.text);

    } catch (error) {
        console.error("Error generating optimizations:", error);
        throw new Error("Failed to communicate with the AI model for optimization.");
    }
};