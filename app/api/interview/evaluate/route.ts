import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  const { question, answer } = await request.json();

  if (!question || !answer) {
    return Response.json(
      { error: '缺少 question 或 answer' },
      { status: 400 }
    );
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-lite',
    contents: `你是一位資深前端面試官。請評估以下回答的優缺點,並給出 1-100 分的評分。\n\n題目:${question}\n\n回答:${answer}`,
  });

  return Response.json({ text: response.text });
}