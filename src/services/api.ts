
import { Message } from '@/components/ChatMessage';
import { toast } from "sonner";

const API_URL = 'https://api.openai.com/v1/chat/completions';

export const getChatCompletion = async (
  messages: Message[], 
  apiKey: string
): Promise<Message> => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: messages,
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to get response from AI');
    }

    const data = await response.json();
    return data.choices[0].message;
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'An error occurred');
    console.error('API Error:', error);
    throw error;
  }
};
