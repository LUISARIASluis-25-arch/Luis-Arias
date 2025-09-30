import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, GameDifficulty } from '../types';
import { DIFFICULTY_SETTINGS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateRecipeChallenge(difficulty: GameDifficulty): Promise<Recipe> {
    const settings = DIFFICULTY_SETTINGS[difficulty];

    const prompt = `
    Crea un desafío de receta para un estudiante de cocina.
    La dificultad es ${difficulty}.
    La receta debe ser apropiada para un estudiante, no demasiado compleja.
    Proporciona lo siguiente en formato JSON:
    1.  'recipeName': El nombre del plato (en español).
    2.  'description': Una breve y apetitosa descripción del plato (en español, 1-2 frases).
    3.  'ingredients': Un objeto con dos arrays:
        -   'correct': Una lista de ${settings.ingredients} ingredientes principales correctos para la receta (ej. "200g de pasta").
        -   'distractors': Una lista de ${settings.distractors} ingredientes incorrectos que no van en la receta.
    4.  'steps': Un objeto con dos arrays:
        -   'correct': Una lista de ${settings.steps} pasos de cocción correctos y en orden.
        -   'distractors': Una lista de ${settings.distractors} pasos de cocción incorrectos o fuera de lugar.

    Asegúrate de que los ingredientes y los pasos sean claros y concisos. El resultado debe ser solo el objeto JSON.
    `;
    
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        recipeName: { type: Type.STRING },
        description: { type: Type.STRING },
        ingredients: {
          type: Type.OBJECT,
          properties: {
            correct: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            distractors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["correct", "distractors"]
        },
        steps: {
          type: Type.OBJECT,
          properties: {
            correct: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            distractors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["correct", "distractors"]
        },
      },
      required: ["recipeName", "description", "ingredients", "steps"]
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonText = response.text.trim();
        const recipeData = JSON.parse(jsonText);

        // Basic validation
        if (!recipeData.recipeName || !recipeData.ingredients || !recipeData.steps) {
          throw new Error("Respuesta de la API con formato incorrecto.");
        }

        return recipeData as Recipe;

    } catch (error) {
        console.error("Error al generar el desafío de receta:", error);
        throw new Error("No se pudo comunicar con el servicio de IA para crear una receta.");
    }
}
