
import { Message } from '@/components/ChatMessage';
import { toast } from "sonner";

// Dynamic API URL: use relative URL in production, localhost in development
const API_URL = import.meta.env.PROD ? '/api/chat' : 'http://localhost:3001/api/chat';

export const getChatCompletion = async (
  messages: Message[]
): Promise<Message> => {
  try {
    console.log('Making API request to:', API_URL);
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
      let errorMessage = 'Failed to get response from AI';
      try {
        const errorData = await response.json();
        errorMessage = errorData.error?.message || errorMessage;
      } catch (e) {
        // If response is not JSON, try to get text
        const errorText = await response.text();
        console.error('Non-JSON error response:', errorText.substring(0, 200) + '...');
        errorMessage = `Server error (${response.status})`;
      }
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data.message;
    
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'An error occurred');
    console.error('API Error:', error);
    throw error;
  }
};
