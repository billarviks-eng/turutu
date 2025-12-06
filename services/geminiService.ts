import { GoogleGenAI, Type, Modality } from "@google/genai";
import { GreetingData, VoiceName } from "../types";

// Initialize Gemini Client
// NOTE: In a real app, ensure process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a creative hello/greeting in a random language.
 */
export const generateGreeting = async (): Promise<GreetingData> => {
  const modelId = "gemini-2.5-flash";
  
  const response = await ai.models.generateContent({
    model: modelId,
    contents: "Generate a unique, friendly greeting in a random world language (it can be common or rare). Provide the greeting, the language name, a pronunciation guide, the English translation, and a brief 1-sentence cultural note about when it is used.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          greeting: { type: Type.STRING },
          language: { type: Type.STRING },
          pronunciation: { type: Type.STRING },
          englishTranslation: { type: Type.STRING },
          culturalNote: { type: Type.STRING },
        },
        required: ["greeting", "language", "pronunciation", "englishTranslation", "culturalNote"],
      },
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as GreetingData;
  }
  
  throw new Error("Failed to generate greeting text.");
};

/**
 * Synthesizes speech for the provided text using Gemini TTS.
 */
export const synthesizeSpeech = async (text: string, voice: VoiceName = VoiceName.Kore): Promise<AudioBuffer> => {
  const modelId = "gemini-2.5-flash-preview-tts";

  const response = await ai.models.generateContent({
    model: modelId,
    contents: `Say the following greeting clearly and naturally: "${text}"`,
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  if (!base64Audio) {
    throw new Error("No audio data returned from Gemini.");
  }

  // Create AudioContext (cross-browser compatible)
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  const audioContext = new AudioContextClass({ sampleRate: 24000 });

  return await decodeAudioData(
    decodeBase64(base64Audio),
    audioContext,
    24000,
    1
  );
};

// --- Audio Helper Functions (from Google GenAI SDK Examples) ---

function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      // Convert Int16 PCM to Float32
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
