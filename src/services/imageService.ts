import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateButtonImage() {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A close-up photorealistic studio shot of a perfectly rendered user interface button. The button is a rounded rectangle, colored in a vibrant, clean sky-blue. The background is a clean, neutral white. Centered perfectly inside the button is the text "Choose Seat (+1 )" in a dark grey, clear, sans-serif font. The button has soft, natural lighting.',
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}
