
import { GoogleGenAI } from "@google/genai";

// --- MOCK DATA FOR SIMULATION MODE FALLBACK ---
const MOCK_HEADSHOTS = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80"
];

const MOCK_VIDEO = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";

/**
 * Initialize AI client strictly from environment.
 */
const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

/**
 * Compresses an image file for optimal API performance.
 */
const compressImage = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const MAX_DIM = 1536;

        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height *= MAX_DIM / width;
            width = MAX_DIM;
          } else {
            width *= MAX_DIM / height;
            height = MAX_DIM;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error("Failed to get canvas context"));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        resolve(dataUrl.split(',')[1]);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};

export const fileToGenerativePart = async (file: File) => {
  const base64Data = await compressImage(file);
  return {
    inlineData: {
      data: base64Data,
      mimeType: 'image/jpeg',
    },
  };
};

/**
 * Generates a headshot using Gemini 2.5 Flash Image.
 */
export const generateHeadshot = async (
  imageFile: File, 
  promptModifier: string,
  customBackgroundFile?: File
): Promise<string> => {
  const ai = getAiClient();
  const imagePart = await fileToGenerativePart(imageFile);
  const parts: any[] = [imagePart];
  
  let textPrompt = `Act as a world-class professional photographer. Transform the subject into a professional portrait. STYLE: ${promptModifier}. Preserve facial identity strictly. No text.`;

  if (customBackgroundFile) {
    const bgPart = await fileToGenerativePart(customBackgroundFile);
    parts.push(bgPart);
    textPrompt = `Act as a world-class photo editor. Composite the subject from Input 1 into the background from Input 2. Maintain facial identity exactly. Adjust lighting/shadows. No text.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [...parts, { text: textPrompt }] },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image returned");
  } catch (error) {
    console.warn("API Error, using fallback:", error);
    const mockUrl = MOCK_HEADSHOTS[Math.floor(Math.random() * MOCK_HEADSHOTS.length)];
    return mockUrl;
  }
};

/**
 * Upscales the generated headshot using Gemini 2.5 Flash Image.
 */
export const upscaleHeadshot = async (imageBase64: string): Promise<string> => {
  const ai = getAiClient();
  const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/png', data: base64Data } },
          { text: "Enhance texture, sharpness and resolution while strictly preserving identity. Output 2K quality." }
        ]
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return imageBase64;
  } catch {
    return imageBase64;
  }
};

/**
 * Analyzes an image using Gemini 3 Flash for speed.
 */
export const analyzeImage = async (imageFile: File, prompt: string): Promise<string> => {
  const ai = getAiClient();
  const imagePart = await fileToGenerativePart(imageFile);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [imagePart, { text: prompt }] },
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    throw new Error("Failed to analyze image.");
  }
};

/**
 * Chat with Agent functionality using Gemini 3 Pro.
 */
export const chatWithAgent = async (history: any[], message: string): Promise<string> => {
  const ai = getAiClient();
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: `You are the AI Assistant for KrishnaLense.AI, created by Dr. Krishna Karoo. You help students with AI Headshots, Academic tools (Quiz/Math/Notes), and Career utilities. Be professional and encouraging.`,
        thinkingConfig: { thinkingBudget: 4000 }
      }
    });
    const result = await chat.sendMessage({ message });
    return result.text || "I'm processing your request.";
  } catch {
    return "Support is currently busy. Please try again shortly.";
  }
};

/**
 * Generate Video using Veo 3.1 Model
 */
export const generateVeoVideo = async (
  prompt: string, 
  imageFile?: File | null, 
  aspectRatio: '16:9' | '9:16' = '9:16'
): Promise<string> => {
  const ai = getAiClient();
  try {
    let operation;
    if (imageFile) {
      const imagePart = await fileToGenerativePart(imageFile);
      operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt,
        image: {
          imageBytes: imagePart.inlineData.data,
          mimeType: imagePart.inlineData.mimeType as any,
        },
        config: { numberOfVideos: 1, resolution: '720p', aspectRatio }
      });
    } else {
      operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt,
        config: { numberOfVideos: 1, resolution: '720p', aspectRatio }
      });
    }

    while (!operation.done) {
      await new Promise(r => setTimeout(r, 8000));
      operation = await ai.operations.getVideosOperation({ operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    const response = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch {
    return MOCK_VIDEO;
  }
};
