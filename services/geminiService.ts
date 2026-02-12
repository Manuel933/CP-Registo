
import { GoogleGenAI, Type } from "@google/genai";
import { WeeklyReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateSpiritualAnalysis = async (reports: WeeklyReport[], month: string) => {
  const dataSummary = reports.map(r => 
    `Data: ${r.date}, Ofertas: ${r.offerings} Kz, Dízimos: ${r.tithes} Kz, Notas: ${r.notes}`
  ).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Como um consultor administrativo de igreja, analise os seguintes dados financeiros e atividades da Paróquia Clínica do Prenda do mês de ${month}. Forneça um breve resumo espiritual e administrativo (máximo 3 parágrafos) encorajando os membros e destacando o crescimento.
      
      Dados:\n${dataSummary}`,
      config: {
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Erro ao gerar análise:", error);
    return "Não foi possível gerar a análise espiritual automática no momento.";
  }
};
