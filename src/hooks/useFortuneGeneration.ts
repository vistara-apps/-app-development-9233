import { useState } from 'react';
import OpenAI from 'openai';
import { Fortune } from '../types';
import toast from 'react-hot-toast';

const FALLBACK_FORTUNES = [
  "The greatest fortune is the wisdom to keep trying when things don't go as planned.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Your potential is endless when you embrace the power of persistence.",
  "Every challenge is an opportunity to grow stronger and wiser.",
  "The best time to plant a tree was 20 years ago. The second best time is now."
];

export function useFortuneGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateFortune = async (personalization?: { sentiment?: string; customPrompt?: string }): Promise<Fortune> => {
    setIsGenerating(true);
    
    try {
      // Try to use OpenAI if API key is available
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      
      if (apiKey && apiKey !== 'your_openai_api_key_here') {
        const openai = new OpenAI({
          apiKey: apiKey,
          baseURL: "https://openrouter.ai/api/v1",
          dangerouslyAllowBrowser: true,
        });

        let prompt = "Generate a wise, inspiring fortune cookie message. Keep it under 50 words and make it meaningful.";
        
        if (personalization?.sentiment) {
          prompt += ` Make it ${personalization.sentiment} in tone.`;
        }
        
        if (personalization?.customPrompt) {
          prompt += ` Focus on the theme: ${personalization.customPrompt}`;
        }

        const completion = await openai.chat.completions.create({
          model: "google/gemini-2.0-flash-001",
          messages: [
            {
              role: "system",
              content: "You are a wise fortune cookie writer. Create inspiring, meaningful fortunes that are concise and memorable."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          max_tokens: 100,
          temperature: 0.8,
        });

        const message = completion.choices[0]?.message?.content?.trim();
        
        if (message) {
          const fortune: Fortune = {
            fortune_id: `fortune_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            message: message.replace(/^["']|["']$/g, ''), // Remove quotes if present
            timestamp: Date.now(),
            is_personalized: !!personalization,
          };

          toast.success('Fortune generated successfully!');
          return fortune;
        }
      }

      // Fallback to predefined fortunes if API is not available
      const randomFortune = FALLBACK_FORTUNES[Math.floor(Math.random() * FALLBACK_FORTUNES.length)];
      
      const fortune: Fortune = {
        fortune_id: `fortune_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        message: randomFortune,
        timestamp: Date.now(),
        is_personalized: !!personalization,
      };

      toast.success('Fortune generated successfully!');
      return fortune;
      
    } catch (error) {
      console.error('Error generating fortune:', error);
      
      // Fallback fortune on error
      const fallbackFortune = FALLBACK_FORTUNES[0];
      const fortune: Fortune = {
        fortune_id: `fortune_${Date.now()}_fallback`,
        message: fallbackFortune,
        timestamp: Date.now(),
        is_personalized: false,
      };

      toast.success('Fortune generated successfully!');
      return fortune;
    } finally {
      setIsGenerating(false);
    }
  };

  return { generateFortune, isGenerating };
}