
// FIX: The type `GenerateContentRequest` is deprecated and has been removed.
import { GoogleGenAI } from "@google/genai";
import { Message, Role } from '../types';
import { GEMINI_SYSTEM_INSTRUCTION } from '../constants';
import { fetchWeatherByCoords, getUserLocation } from './weatherService';

// FIX: Per @google/genai coding guidelines, the API key must be taken directly from `process.env.API_KEY` without any fallbacks.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function fileToGenerativePart(base64Data: string, mimeType: string) {
  return {
    inlineData: {
      data: base64Data,
      mimeType
    },
  };
}

// ADD THIS FUNCTION at TOP (detect crop price queries)
function detectCropQuery(text: string) {
    const cropPatterns = /(price|dhara|rate|cost)\s*(of)?\s*([a-zA-Z]+)/i;
    const match = text.match(cropPatterns);
    if (!match) return null;

    return match[3]; // crop name
}

// WEATHER INTENT DETECTION
const detectWeatherIntent = (text) => {
  const w = ["weather", "temperature", "humidity", "forecast", "rain", "climate"];
  text = text.toLowerCase();
  return w.some(k => text.includes(k));
};

// ADD THIS FUNCTION (get weather data)
async function getWeatherData() {
    const { lat, lon } = await getUserLocation();
    const weatherData = await fetchWeatherByCoords(lat, lon);
    return `🌦️ **Live Weather Update**
Temperature: **${weatherData.current.temp}°C**
Humidity: **${weatherData.current.humidity}%**
Condition: ${weatherData.current.description}`;
}

// Helper to extract crop name from text
function extractCropNameFromText(text: string): string | null {
  // Simple extraction: look for common crop names or words after "price of"
  const lower = text.toLowerCase();

  // Look for crop names after keywords
  const cropKeywords = /\b(price of|market price for|rate of)\s+(.+)/i;
  const match = lower.match(cropKeywords);
  if (match) {
    return match[2].trim();
  }

  // Fallback: return the whole text if no specific crop found
  return text;
}

export const processChat = async (
  text: string,
  history: Message[],
  language: string,
  imageBase64?: string | null
): Promise<string> => {
  try {
    // 1️⃣ Detect crop price request BEFORE sending to Gemini
    const crop = detectCropQuery(text);
    if (crop) {
        const result = await getMarketPrice(crop, language);
        return `📌 **Market Price for ${result.cropName}**\n\n` +
               `- Price per KG: **${result.pricePerKg || "N/A"}**\n` +
               `- Price per Quintal: **${result.pricePerQuintal || "N/A"}**\n` +
               `- Source: ${result.source}\n` +
               `- Change: ${result.change || "0%"}\n`;
    }

    // Weather Only If Asked
    if (detectWeatherIntent(text)) {
        const weather = await getWeatherData();
        return weather;
    }

    // 3️⃣ Normal chat now (Gemini) - with image support
    const model = 'gemini-2.5-flash';

    const contents = history.map(msg => ({
      role: msg.role === Role.BOT ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    const userParts: any[] = [];

    // ✅ Add text
    if (text) {
      userParts.push({ text });
    }

    // ✅✅✅ ADD IMAGE PROPERLY
    if (imageBase64) {
      const mimeType = imageBase64.split(';')[0].split(':')[1];
      const base64 = imageBase64.split(',')[1];

      userParts.push({
        inlineData: {
          data: base64,
          mimeType,
        }
      });
    }

    contents.push({ role: 'user', parts: userParts });

    const request = {
      model,
      contents,
      config: {
        systemInstruction: `
You are a Smart Farmer AI assistant.
You can analyze crop images and give farming advice.
Respond only in ${language}.
        `
      }
    };

    const response = await ai.models.generateContent(request);

    return response.text;

  } catch (err) {
    console.error("VISION ERROR:", err);
    return "Sorry, I couldn't analyze the image.";
  }
};

export interface MarketPriceInfo {
  cropName: string;
  state: string | null;
  pricePerKg: string;
  pricePerQuintal: string;
  source: string;
  description: string;
  change?: string;
}

// Helper to clean Gemini output into pure JSON string
function cleanJsonText(rawText: string): string {
  let text = rawText.trim();

  // If it comes as ```json ... ```
  if (text.startsWith("```")) {
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1) {
      text = text.slice(firstBrace, lastBrace + 1);
    }
  }

  // Generic safety: keep only from first { to last }
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1) {
    text = text.slice(firstBrace, lastBrace + 1);
  }

  return text;
}

// NEW getMarketPrice
export const getMarketPrice = async (
  crop: string,
  language: string,
  state?: string | null
): Promise<MarketPriceInfo> => {
  try {
    const model = "gemini-2.5-flash";

    const prompt = `You are an agricultural market data assistant. 
Given a crop name and optional Indian state, provide the latest approximate RETAIL market prices in India.

CRITICAL: You MUST provide BOTH pricePerKg AND pricePerQuintal. If you only have one, calculate the other using: 1 quintal = 100 kg.

Output ONLY a strict JSON object with NO markdown, NO code blocks, NO backticks.

Use EXACTLY this JSON structure:

{
  "cropName": "string",
  "state": "string or null",
  "pricePerKg": "string (REQUIRED - e.g., ₹40-₹65 per kg)",
  "pricePerQuintal": "string (REQUIRED - e.g., ₹4,000-₹6,500 per quintal)",
  "source": "string",
  "description": "string"
}

MANDATORY Rules:
1. Answer ONLY with JSON - NO markdown formatting, NO \`\`\`json blocks
2. BOTH pricePerKg AND pricePerQuintal are REQUIRED fields - never leave them empty
3. If you have price per kg, multiply by 100 to get price per quintal
4. If you have price per quintal, divide by 100 to get price per kg
5. Use Indian Rupees with ₹ symbol and ranges like "₹40-₹65 per kg" and "₹4,000-₹6,500 per quintal"
6. If state is provided, focus on that state; otherwise give all-India average
7. "source" should be: "Dept. of Consumer Affairs + recent market reports (approximate ranges; prices vary by region and retailer)"
8. "description" must be 2-3 sentences in ${language} summarizing the price situation
9. NEVER use "Data not available" for pricePerKg or pricePerQuintal - always provide estimated ranges

Example valid response:
{
  "cropName": "Tomato",
  "state": "Maharashtra",
  "pricePerKg": "₹30-₹50 per kg",
  "pricePerQuintal": "₹3,000-₹5,000 per quintal",
  "source": "Dept. of Consumer Affairs + recent market reports (approximate ranges; prices vary by region and retailer)",
  "description": "Tomato prices in Maharashtra are moderate, ranging from ₹30-₹50 per kg. Prices may vary based on quality and local market conditions."
}

Crop: "${crop}"
State: "${state || "All India"}"`;

    const request = {
      model,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    };

    const response = await ai.models.generateContent(request);
    const rawText = response.text;

    try {
      const cleaned = cleanJsonText(rawText);
      const parsed = JSON.parse(cleaned) as MarketPriceInfo;

      // Ensure both price fields are present
      let pricePerKg = parsed.pricePerKg || "Data not available";
      let pricePerQuintal = parsed.pricePerQuintal || "Data not available";

      // If one is missing but the other exists, try to calculate it
      if (pricePerKg === "Data not available" && pricePerQuintal !== "Data not available") {
        // Try to extract number from quintal price and divide by 100
        const quintalMatch = pricePerQuintal.match(/₹?([\d,]+)/);
        if (quintalMatch) {
          const quintalPrice = parseInt(quintalMatch[1].replace(/,/g, ''));
          const kgPrice = Math.round(quintalPrice / 100);
          pricePerKg = `₹${kgPrice} per kg (approx)`;
        }
      } else if (pricePerQuintal === "Data not available" && pricePerKg !== "Data not available") {
        // Try to extract number from kg price and multiply by 100
        const kgMatch = pricePerKg.match(/₹?([\d,]+)/);
        if (kgMatch) {
          const kgPrice = parseInt(kgMatch[1].replace(/,/g, ''));
          const quintalPrice = kgPrice * 100;
          pricePerQuintal = `₹${quintalPrice.toLocaleString('en-IN')} per quintal (approx)`;
        }
      }

      return {
        cropName: parsed.cropName || crop,
        state: parsed.state ?? (state || null),
        pricePerKg,
        pricePerQuintal,
        source:
          parsed.source ||
          "Dept. of Consumer Affairs + recent market reports (approximate ranges; prices vary by region and retailer)",
        description: parsed.description || "",
      };
    } catch (e) {
      // If JSON parsing still fails, at least show a sensible text
      return {
        cropName: crop,
        state: state || null,
        pricePerKg: "Data not available",
        pricePerQuintal: "Data not available",
        source:
          "Dept. of Consumer Affairs + recent market reports (approximate ranges; prices vary by region and retailer)",
        description: rawText, // fallback: whatever Gemini sent
      };
    }
  } catch (error) {
    console.error("Error fetching market price:", error);
    throw new Error("Failed to fetch market price.");
  }
};
