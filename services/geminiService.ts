import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

// CRITICAL FIX: Do not initialize GoogleGenAI at the top level.
// Accessing process.env.API_KEY immediately causing "process is not defined" crash in browser environments.

export const generateRecipe = async (prompt: string): Promise<Recipe | null> => {
  try {
    // Initialize the client ONLY when the function is called
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Создай подробный, креативный кулинарный рецепт на основе следующего запроса: "${prompt}". 
      Рецепт должен быть интересным, современным. Если запрос связан с собаками, сделай рецепт безопасным для собак, иначе - для людей.
      Ответ должен быть на русском языке.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            ingredients: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            instructions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            prepTime: { type: Type.STRING },
            servings: { type: Type.NUMBER },
            difficulty: { type: Type.STRING, enum: ['Легко', 'Средне', 'Сложно', 'Эксперт'] },
            calories: { type: Type.NUMBER },
            tags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["title", "description", "ingredients", "instructions", "prepTime", "difficulty"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;

    const recipeData = JSON.parse(text) as Recipe;
    // Add a placeholder image since the text model doesn't generate images directly
    recipeData.imageUrl = `https://source.unsplash.com/800x600/?food,${encodeURIComponent(recipeData.title)}`;
    
    return recipeData;

  } catch (error) {
    console.error("Error generating recipe:", error);
    return null;
  }
};