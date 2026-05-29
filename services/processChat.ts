// services/processChat.ts
import { GoogleGenAI } from "@google/genai";
import { Message } from '../types';
import { getLiveWeatherByCity } from './weatherService';
import { getMarketPrice } from './geminiService';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const processChat = async (
  text: string,
  history: Message[],
  language: string,
  imageBase64?: string | null
): Promise<string> => {

  const lowerText = text.toLowerCase().trim();

  // ✅ WEATHER INTENT — ONLY if explicitly asking for WEATHER OF A PLACE
  if (isStrictWeatherQuery(lowerText)) {
    return await getLiveWeather(text);
  }

  // ✅ MARKET PRICE INTENT — ONLY if price keywords + crop exist
  if (isStrictMarketQuery(lowerText)) {
    return await getMarketPriceFromChat(text);
  }

  // ✅ IMAGE ANALYSIS
  if (imageBase64) {
    return await analyzeCropImage(imageBase64);
  }

  // ✅ NORMAL AI CHAT (NO WEATHER TRIGGER HERE)
  return await getGeminiChatResponse(text);
};

/* ---------------- WEATHER ---------------- */

function isStrictWeatherQuery(text: string): boolean {
  return (
    text.includes("weather in") ||
    text.includes("temperature in") ||
    text.includes("climate in")
  );
}

async function getLiveWeather(text: string): Promise<string> {
  const city = extractCityFromText(text);

  if (!city) {
    return "Please specify a city. Example: *weather in Bengaluru*";
  }

  try {
    const weather = await getLiveWeatherByCity(city);

    return `🌦️ **Live Weather Update for ${city}**
Temperature: **${weather.temperature}°C**
Humidity: **${weather.humidity}%**
Condition: ${weather.description}`;
  } catch (error) {
    return "⚠️ Unable to fetch live weather right now.";
  }
}

function extractCityFromText(text: string): string | null {
  const match =
    text.match(/weather in ([a-zA-Z\s]+)/i) ||
    text.match(/temperature in ([a-zA-Z\s]+)/i) ||
    text.match(/climate in ([a-zA-Z\s]+)/i);

  return match ? match[1].trim() : null;
}

/* ---------------- MARKET PRICE ---------------- */

function isStrictMarketQuery(text: string): boolean {
  return (
    (text.includes("price of") ||
      text.includes("market price of") ||
      text.includes("rate of")) &&
    extractCropFromText(text) !== null
  );
}

async function getMarketPriceFromChat(text: string): Promise<string> {
  const crop = extractCropFromText(text);

  if (!crop) return "Please specify a crop name.";

  try {
    const result = await getMarketPrice(crop, "English");

    return `📌 **Market Price for ${result.cropName}**

- Price per KG: **${result.pricePerKg || "N/A"}**
- Price per Quintal: **${result.pricePerQuintal || "N/A"}**
- Source: ${result.source}
- Change: ${result.change || "0%"} `;
  } catch (error) {
    return "⚠️ Unable to fetch market price right now.";
  }
}

function extractCropFromText(text: string): string | null {
  const cropMatch =
    text.match(/price of ([a-zA-Z]+)/i) ||
    text.match(/market price of ([a-zA-Z]+)/i) ||
    text.match(/rate of ([a-zA-Z]+)/i);

  return cropMatch ? cropMatch[1].trim() : null;
}

/* ---------------- IMAGE ANALYSIS ---------------- */

async function analyzeCropImage(imageBase64: string): Promise<string> {
  try {
    const model = 'gemini-2.5-flash';
    const mimeType = imageBase64.split(';')[0].split(':')[1];
    const base64 = imageBase64.split(',')[1];

    const request = {
      model,
      contents: [{
        role: 'user',
        parts: [
          { text: "Analyze this crop image and provide farming advice." },
          {
            inlineData: {
              data: base64,
              mimeType,
            }
          }
        ]
      }],
    };

    const response = await ai.models.generateContent(request);
    return response.text;

  } catch (err) {
    return "Sorry, I couldn't analyze the image.";
  }
}

/* ---------------- NORMAL AI ---------------- */

async function getGeminiChatResponse(text: string): Promise<string> {
  try {
    const model = 'gemini-2.5-flash';

    const request = {
      model,
      contents: [{ role: 'user', parts: [{ text }] }],
      config: {
        systemInstruction: `
You are a Smart Farmer AI assistant.
Give only farming-related answers.
Do NOT return weather unless user asks explicitly.
Respond only in English.
        `
      }
    };

    const response = await ai.models.generateContent(request);
    return response.text;

  } catch (err) {
    return "Sorry, I couldn't generate a response.";
  }
}
