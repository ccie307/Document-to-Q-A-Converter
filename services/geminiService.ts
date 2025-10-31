import { GoogleGenAI } from '@google/genai';
import type { QAPair, DocumentFile } from '../types';
import type { Part } from '@google/genai';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateQAPairs(
  documentFile: DocumentFile
): Promise<QAPair[]> {
  const model = 'gemini-2.5-flash-image';
  
  const prompt = `You are a multi-talented AI expert in creating training data. Your task is to analyze the provided document (image or PDF) and generate insightful question-answer pairs.

**NEW, CRITICAL CAPABILITY:** For answers that would be significantly enhanced by a visual aid (like explaining a process, illustrating a part from a diagram, or showing an example), you **must generate an image** and include it as a base64 encoded string in the 'imageBase64' field. For text-only answers, leave 'imageBase64' null or omit it.

**LANGUAGE INSTRUCTION:** First, automatically detect the predominant language of the document. All text in your response (questions and answers) **must** be in that same detected language.

Your process:
1.  Thoroughly analyze all content: text, images, charts, and diagrams across all pages.
2.  Formulate insightful questions about the key information.
3.  Provide accurate, concise answers based *only* on the document's content.
4.  Where an answer can be visually explained, generate a simple, clear, illustrative image and embed its base64 string.

**OUTPUT FORMATTING:** Your final output MUST be a raw JSON string representing an array of objects. Do not wrap it in markdown backticks or any other text. Each object must have a "question" (string), "answer" (string), and an optional "imageBase64" (string) field.

**CRITICAL JSON RULE:** Your output must be a single, valid JSON string. Adhere strictly to these formatting rules:
1.  **Escape Double Quotes:** Any double quote (") inside a string value MUST be escaped with a backslash (\\"). Example: "What is \\"Gemini\\"?"
2.  **Escape Newlines:** Any newline character inside a string value MUST be escaped as \\n. Do not use literal newlines within strings. Any other control characters must also be properly escaped.

Example output format:
[
  {
    "question": "What is the capital of France?",
    "answer": "The capital of France is Paris."
  },
  {
    "question": "Show me the Eiffel Tower.",
    "answer": "Here is an illustration of the Eiffel Tower.",
    "imageBase64": "iVBORw0KGgoAAAANSUhEUgA..."
  }
]`;
  
  const parts: Part[] = [
    { text: prompt },
    {
      inlineData: {
        data: documentFile.base64,
        mimeType: documentFile.mimeType,
      },
    },
  ];

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: parts },
      config: {
        temperature: 0.5,
      },
    });
    
    let jsonString = response.text.trim();
    
    // Clean up potential markdown formatting from the response
    if (jsonString.startsWith('```json')) {
        jsonString = jsonString.substring(7, jsonString.length - 3).trim();
    } else if (jsonString.startsWith('```')) {
        jsonString = jsonString.substring(3, jsonString.length - 3).trim();
    }

    const parsedJson = JSON.parse(jsonString);
    
    if (!Array.isArray(parsedJson)) {
        throw new Error("API did not return a valid array of Q&A pairs.");
    }
    
    return parsedJson as QAPair[];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate Q&A pairs. Please check the console for more details.");
  }
}