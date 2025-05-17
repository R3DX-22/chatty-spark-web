
import { Message } from '@/components/ChatMessage';
import { toast } from "sonner";

const API_URL = '/api/chat'; // Changed to point to our backend endpoint

export const getChatCompletion = async (
  messages: Message[]
): Promise<Message> => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: messages,
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to get response from AI');
    }

    const data = await response.json();
    return data.message;
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'An error occurred');
    console.error('API Error:', error);
    throw error;
  }
};
