
import { GoogleGenAI, Type } from "@google/genai";
import { ThemeType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchSentences = async (theme: ThemeType, count: number = 10): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `"${theme}" 테마에 맞는 한글 타자 연습용 문장 ${count}개를 생성해주세요. 
                 문장의 길이는 15자에서 40자 사이로 다양하게 구성해주세요. 
                 너무 어렵지 않은 단어들을 사용해주세요.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentences: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Generated Hangeul sentences'
            }
          },
          required: ['sentences']
        }
      }
    });

    const data = JSON.parse(response.text || '{"sentences": []}');
    return data.sentences;
  } catch (error) {
    console.error("Failed to fetch sentences from Gemini:", error);
    // Fallback content
    return [
      "하늘은 스스로 돕는 자를 돕는다.",
      "실패는 성공의 어머니이다.",
      "시작이 반이라는 말이 있습니다.",
      "아침 일찍 일어나는 새가 벌레를 잡는다.",
      "가는 정이 있어야 오는 정이 있다."
    ];
  }
};

export const fetchWords = async (theme: ThemeType, count: number = 20): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `"${theme}" 테마에 맞는 한국어 단어 ${count}개를 생성해주세요. 
                 글자 수는 2자에서 5자 사이로 구성해주세요.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            words: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Generated Hangeul words'
            }
          },
          required: ['words']
        }
      }
    });

    const data = JSON.parse(response.text || '{"words": []}');
    return data.words;
  } catch (error) {
    console.error("Failed to fetch words from Gemini:", error);
    return ["사과", "바나나", "대한민국", "컴퓨터", "우주", "사랑", "미래", "희망", "바다", "하늘"];
  }
};
