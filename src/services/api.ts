
import { Message } from '@/components/ChatMessage';
import { toast } from "sonner";

// Using a mock response since the backend endpoint doesn't exist
const mockResponse = (content: string): Message => ({
  role: 'assistant',
  content: content
});

export const getChatCompletion = async (
  messages: Message[]
): Promise<Message> => {
  try {
    // Since the /api/chat endpoint is returning 404, we'll use a mock implementation
    // This would be replaced with actual API call once the backend is ready
    console.log("Processing chat message:", messages[messages.length - 1].content);
    
    const lastUserMessage = messages[messages.length - 1].content.toLowerCase();
    
    // Simple response logic
    let responseContent = '';
    
    if (lastUserMessage.includes('hello') || lastUserMessage.includes('hi')) {
      responseContent = "Hello! I'm SAGE AI. How can I help you today?";
    } else if (lastUserMessage.includes('help')) {
      responseContent = "I can help answer questions, provide information, or assist with problem-solving. What would you like to know?";
    } else if (lastUserMessage.includes('thanks') || lastUserMessage.includes('thank you')) {
      responseContent = "You're welcome! Is there anything else I can help you with?";
    } else {
      responseContent = "I'm a simple AI chatbot. In a production environment, I would connect to a more sophisticated backend or AI service to provide helpful responses. How else can I assist you?";
    }
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return mockResponse(responseContent);
    
    /* Commented out the actual API call until a backend is available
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
    */
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'An error occurred');
    console.error('API Error:', error);
    throw error;
  }
};
