import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Language, ModelType } from '../types';

// Initialize the client. The API key is guaranteed to be in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Sends a math problem to Gemini for solving.
 * @param text The text prompt/problem.
 * @param imageBase64 Optional base64 encoded image.
 * @param language The target language for the explanation.
 * @param isDetailed Whether to provide a deep step-by-step explanation (Pro plan).
 * @param topic Optional math topic to guide the solution.
 * @returns The text response from the model.
 */
export const solveMathProblem = async (
  text: string,
  imageBase64: string | undefined,
  language: Language,
  isDetailed: boolean,
  topic?: string
): Promise<string> => {
  
  const topicContext = topic 
    ? `CONTEXT: The user has identified this problem as belonging to the field of **${topic}**. Apply principles, theorems, and notation specific to ${topic}.` 
    : '';

  const detailInstruction = isDetailed 
    ? "PROVIDE A HIGHLY DETAILED, DEEP STEP-BY-STEP EXPLANATION. Break down every single logical leap, formula derivation, and calculation. This is a premium educational response."
    : "Provide a clear and correct solution. Show key steps briefly but focus on the final answer and main logic.";

  const languageInstruction = `
    You are an expert mathematics tutor capable of solving problems from Algebra to Category Theory.
    
    CRITICAL INSTRUCTION:
    - Provide the solution and explanation in **${language}**.
    - If the user asks in a different language, still prioritize the requested output language: ${language}.
    - ${topicContext}
    - ${detailInstruction}
    - Use LaTeX for ALL mathematical expressions. 
    - Wrap inline math in single dollar signs, e.g., $E=mc^2$.
    - Wrap block equations in double dollar signs, e.g., $$ \int_0^\infty e^{-x} dx = 1 $$.
    - If the input is an image, FIRST extract and transcribe the mathematical content exactly as it appears in the image, THEN provide the solution.
  `;

  const parts: any[] = [];

  // Add image if present
  if (imageBase64) {
    // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,")
    const base64Data = imageBase64.split(',')[1] || imageBase64;
    parts.push({
      inlineData: {
        data: base64Data,
        mimeType: 'image/jpeg', 
      },
    });
  }

  // Construct prompt based on whether text and/or image is present
  let promptText = "";
  if (imageBase64) {
    if (!text || text.trim() === "") {
      promptText = "Task: Analyze the provided image, transcribe the mathematical problem found within it, and then solve it.";
    } else {
      promptText = `User Note: "${text}"\n\nTask: Analyze the provided image for the mathematical problem, considering the user's note, transcribe the problem, and solve it.`;
    }
  } else {
    promptText = `Problem to solve: ${text}`;
  }

  // Add text prompt
  parts.push({
    text: `${languageInstruction}\n\n${promptText}`
  });

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: ModelType.GEMINI_PRO, 
      contents: {
        parts: parts
      },
      config: {
        temperature: 0.4,
      }
    });

    return response.text || "I couldn't generate a solution. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};