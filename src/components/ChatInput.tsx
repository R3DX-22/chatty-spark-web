
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SendIcon } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2">
      <div className="flex-1 relative">
        <textarea
          className="w-full resize-none border rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-chatbot-accent min-h-[60px] max-h-[200px] dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          disabled={disabled}
          rows={1}
        />
      </div>
      <Button 
        type="submit" 
        className="bg-chatbot-accent hover:bg-opacity-90 text-white rounded-full p-3 h-[50px] w-[50px] flex items-center justify-center"
        disabled={disabled || !input.trim()}
      >
        <SendIcon className="h-5 w-5" />
      </Button>
    </form>
  );
};

export default ChatInput;
