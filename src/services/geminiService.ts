import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateLogoImage(prompt: string, style: string, colors: string) {
  const fullPrompt = `Một logo chuyên nghiệp cho thương hiệu. 
  Tên thương hiệu: ${prompt}. 
  Phong cách: ${style}. 
  Bảng màu: ${colors}. 
  Logo nên tối giản, sạch sẽ và mang tính biểu tượng. 
  Nền trắng, căn giữa, phong cách vector.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: fullPrompt,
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

export async function suggestLogoConcepts(brandName: string, description: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Gợi ý 3 ý tưởng logo sáng tạo cho thương hiệu tên là "${brandName}". 
    Mô tả: ${description}. 
    Với mỗi ý tưởng, hãy cung cấp bằng tiếng Việt:
    1. Một mô tả trực quan (visualDescription).
    2. Màu sắc khuyên dùng (recommendedColors).
    3. "Cảm giác" hoặc phong cách (vibe).
    Trả về dưới dạng mảng JSON gồm các đối tượng.`,
    config: {
      responseMimeType: "application/json",
    }
  });

  return JSON.parse(response.text);
}
