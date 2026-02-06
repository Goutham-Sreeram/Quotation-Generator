import { GoogleGenerativeAI } from "@google/generative-ai";

export interface AIQuotationSuggestion {
    items: {
        description: string;
        quantity: number;
        rate: number;
    }[];
    suggestedName?: string;
}

export async function generateQuotationContent(description: string, apiKey: string): Promise<AIQuotationSuggestion> {
    const genAI = new GoogleGenerativeAI(apiKey);
    // gemini-1.5-flash is good for free tier
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    You are a professional project manager creating a quotation.
    Based on the following project description, generate a list of line items (services), estimated quantities, and unit rates (in USD).
    Be realistic but generous.
    
    Project Description: "${description}"
    
    Return ONLY valid JSON. No Markdown formatting. No explanation.
    
    Format:
    {
      "items": [
        { "description": "Service Item Name", "quantity": 1, "rate": 150 }
      ]
    }
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();

        // Cleanup markdown if present
        text = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(text);
    } catch (error) {
        console.error("AI Generation Error", error);
        throw new Error("Failed to generate content. Check API Key or Quota.");
    }
}
