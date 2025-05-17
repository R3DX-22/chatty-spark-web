
import React from 'react';
import { cn } from '@/lib/utils';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={cn(
      "flex w-full mb-4",
      isUser ? "justify-end" : "justify-start"
    )}>
      <div className={cn(
        "max-w-[80%] px-4 py-3 rounded-2xl",
        isUser 
          ? "bg-chatbot-user text-gray-800 dark:bg-blue-600 dark:text-white rounded-tr-none" 
          : "bg-chatbot-assistant text-gray-800 dark:bg-gray-700 dark:text-white rounded-tl-none"
      )}>
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
