import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRecipe = async (prompt: string): Promise<Recipe | null> => {
  try {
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
    // Ideally, we would call an image generation model here, but for this demo we'll use a placeholder
    recipeData.imageUrl = `https://source.unsplash.com/800x600/?food,${encodeURIComponent(recipeData.title)}`;
    
    return recipeData;

  } catch (error) {
    console.error("Error generating recipe:", error);
    return null;
  }
};