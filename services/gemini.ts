import { GoogleGenAI } from "@google/genai";
import { Tool, ToolCategory, PricingModel } from "../types";

// Initialize Gemini API Client
const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;

const isValidApiKey = (key: string | undefined): boolean => {
  if (!key) return false;
  if (key === 'PLACEHOLDER_API_KEY') return false;
  if (key.length < 20) return false;
  if (!key.startsWith('AIza')) return false; // Gemini API keys start with AIza
  return true;
};

if (!apiKey) {
  console.error("❌ GEMINI_API_KEY environment variable is not set. Please add it to your .env.local file.");
} else if (!isValidApiKey(apiKey)) {
  console.error("❌ Invalid API Key format. Make sure you've set a valid GEMINI_API_KEY. It should start with 'AIza'");
} else {
  console.log("✅ API Key loaded successfully:", apiKey.substring(0, 15) + "...");
}

const ai = isValidApiKey(apiKey) ? new GoogleGenAI({ apiKey }) : null;

export function isApiKeyConfigured(): boolean {
  return isValidApiKey(apiKey);
}

export function getApiKeyStatus(): { valid: boolean; message: string } {
  if (!apiKey) {
    return { valid: false, message: "API key not set in environment variables" };
  }
  if (!isValidApiKey(apiKey)) {
    return { valid: false, message: "Invalid API key format. Should start with 'AIza'" };
  }
  return { valid: true, message: "API key is valid" };
}

const SYSTEM_PROMPT = `
  You are an expert AI tools directory assistant.
  Find real, currently available AI tools based on the user's request.
  You MUST use the 'googleSearch' tool to verify availability and details.
  
  Return ONLY a raw JSON array of objects. No markdown, no code blocks.
  
  JSON Structure per tool:
  {
    "name": "Exact Tool Name",
    "description": "Short, punchy description (max 100 chars)",
    "category": "One of: Coding, Image Generation, Video, Writing, Productivity, Chatbots, Audio/Music, No-Code, Other",
    "pricing": "One of: Free, Freemium, Paid",
    "features": ["Feature1", "Feature2", "Feature3"],
    "website": "Direct URL to homepage (e.g. https://www.jasper.ai)"
  }
`;

function getFaviconUrl(url: string): string {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  } catch (e) {
    return `https://ui-avatars.com/api/?background=random&color=fff&size=128`;
  }
}

export async function getTrendingTools(): Promise<Tool[]> {
  return searchAiTools("Top 12 most popular and trending AI tools currently available in 2025 across different categories like video, coding, and chatbots.");
}

export async function searchAiTools(query: string): Promise<Tool[]> {
  const status = getApiKeyStatus();
  if (!status.valid) {
    console.error("❌ " + status.message);
    throw new Error(status.message + ". Please add GEMINI_API_KEY=your_key to your .env.local file.");
  }

  if (!ai) {
    const error = "❌ Gemini API is not initialized.";
    console.error(error);
    throw new Error("API configuration failed. Please restart the dev server after adding your API key.");
  }

  try {
    console.log("🔍 Searching for:", query);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${SYSTEM_PROMPT}\n\nQuery: "${query}"`,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const text = response.text || "";
    console.log("📥 API Response received, length:", text.length);
    
    // Clean up response to ensure valid JSON
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    
    if (!jsonMatch) {
      console.warn("⚠️ No JSON found in response. Raw response:", text.substring(0, 200));
      return [];
    }
    
    let rawTools: any[] = [];
    try {
      rawTools = JSON.parse(jsonMatch[0]);
      console.log("✅ Parsed", rawTools.length, "tools");
    } catch (e) {
      console.error("❌ JSON Parse Error", e);
      return [];
    }

    // Map and sanitize
    return rawTools.map((t, index) => ({
      id: Date.now() + index,
      name: t.name || "Unknown AI",
      description: t.description || "No description available.",
      category: Object.values(ToolCategory).includes(t.category) ? t.category : ToolCategory.Other,
      pricing: Object.values(PricingModel).includes(t.pricing) ? t.pricing : PricingModel.Paid,
      features: Array.isArray(t.features) ? t.features.slice(0, 3) : ["AI"],
      website: t.website || "#",
      logo: getFaviconUrl(t.website || ""),
      isGenerated: true
    }));

  } catch (error: any) {
    console.error("❌ Gemini API Error Details:", error);
    
    const errorMsg = error?.message || JSON.stringify(error);
    const statusCode = error?.status || error?.code;
    
    console.log("Error message:", errorMsg);
    console.log("Status/Code:", statusCode);
    
    // Check for authentication/invalid API key errors
    if (
      statusCode === 401 || 
      statusCode === 403 ||
      errorMsg?.includes('API key') || 
      errorMsg?.includes('authentication') ||
      errorMsg?.includes('invalid_api_key') ||
      errorMsg?.includes('403') ||
      errorMsg?.includes('401') ||
      errorMsg?.toLowerCase().includes('permission denied')
    ) {
      console.error("🔑 API Key Issue Detected");
      throw new Error("Invalid or expired API key. Please verify your GEMINI_API_KEY in .env.local file is correct.");
    }
    
    // Check if it's a network error
    if (errorMsg?.includes('fetch') || errorMsg?.includes('network') || errorMsg?.includes('ECONNREFUSED')) {
      throw new Error("Network error. Please check your internet connection.");
    }
    
    // Check for quota errors
    if (errorMsg?.includes('quota') || errorMsg?.includes('exhausted')) {
      throw new Error("API quota exceeded. Please try again later.");
    }
    
    // Generic error fallback with full details
    throw new Error(`API Error: ${errorMsg}`);
  }
}