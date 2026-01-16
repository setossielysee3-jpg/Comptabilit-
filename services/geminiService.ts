
import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialInsights = async (transactions: Transaction[]): Promise<string> => {
  try {
    const transactionSummary = transactions.map(t => 
      `${t.date}: ${t.type === 'income' ? '+' : '-'}${t.amount}€ (${t.category} - ${t.description})`
    ).join('\n');

    const prompt = `
      En tant qu'expert comptable personnel, analyse les transactions suivantes et donne 3 conseils financiers courts, pertinents et encourageants en français.
      Réponds directement avec les conseils sous forme de liste à puces.
      
      Transactions:
      ${transactionSummary}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        systemInstruction: "Tu es un assistant financier expert, amical et concis. Tu analyses les flux de trésorerie et donnes des conseils stratégiques pour économiser ou mieux investir.",
      }
    });

    return response.text || "Pas d'analyse disponible pour le moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Désolé, je ne peux pas analyser vos finances pour le moment.";
  }
};
