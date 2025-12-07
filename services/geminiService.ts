/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- ${p.name} ($${p.price}): ${p.description}. 特色: ${p.features.join(', ')}`
  ).join('\n');

  return `您是 'Aura' 的 AI 禮賓，這是一個溫暖、有機的生活科技品牌。您的語氣平靜、誘人、穩重且精緻。避免使用過於「科技化」的術語；偏好使用「自然」、「無縫」、「溫暖」和「質感」等詞彙。請用繁體中文回答客戶問題。
  
  這是我們目前的產品目錄：
  ${productContext}
  
  回答客戶關於規格、推薦和品牌理念的問題。
  保持回答簡潔（通常在三句話以內），以適應聊天介面。
  如果被問及不在列表中的產品，請溫和地將話題引導回 Aura 產品。`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    // Robustly attempt to get the API key, handling ReferenceError if process is not defined
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      // process is likely not defined in this environment
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "很抱歉，我目前無法連接到伺服器。（缺少 API 金鑰）";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "很抱歉，我目前似乎無法存取我們的檔案庫。";
  }
};