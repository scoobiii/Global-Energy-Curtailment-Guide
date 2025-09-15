import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export const useImageGeneration = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/png',
          aspectRatio: '1:1',
        },
      });

      if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image?.imageBytes) {
        const base64Image = response.generatedImages[0].image.imageBytes;
        const url = `data:image/png;base64,${base64Image}`;
        setImageUrl(url);
      } else {
        throw new Error('API did not return a valid image.');
      }
    } catch (e) {
      console.error(e);
      setError('Failed to generate. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { imageUrl, isLoading, error, generateImage };
};
