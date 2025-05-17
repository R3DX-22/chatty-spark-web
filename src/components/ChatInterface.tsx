
import React, { useState, useRef, useEffect } from 'react';
import ChatMessage, { Message } from './ChatMessage';
import ChatInput from './ChatInput';
import ApiKeyConfig from './ApiKeyConfig';
import LoadingDots from './LoadingDots';
import WelcomeMessage from './WelcomeMessage';
import { getChatCompletion } from '@/services/api';
import { toast } from "sonner";

const LOCALSTORAGE_KEY = 'openai-api-key';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [apiKey, setApiKey] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showWelcome, setShowWelcome] = useState(true);

  // Load API key from localStorage on component mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem(LOCALSTORAGE_KEY);
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;
    
    if (!apiKey) {
      toast.warning('Please enter your OpenAI API key first');
      return;
    }

    setShowWelcome(false);
    
    // Add user message to chat
    const userMessage: Message = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    
    setIsLoading(true);
    
    try {
      // Send all messages for context
      const assistantMessage = await getChatCompletion([...messages, userMessage], apiKey);
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      // Error handling is done in the API service
    } finally {
      setIsLoading(false);
    }
  };

  const saveApiKey = () => {
    if (apiKey) {
      localStorage.setItem(LOCALSTORAGE_KEY, apiKey);
      toast.success('API key saved');
    } else {
      localStorage.removeItem(LOCALSTORAGE_KEY);
      toast.error('API key removed');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-chatbot-background">
      <header className="p-4 border-b bg-white">
        <h1 className="text-xl font-bold text-center">AI Chatbot</h1>
      </header>
      
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="p-4">
          <ApiKeyConfig 
            apiKey={apiKey} 
            onApiKeyChange={setApiKey} 
            onSave={saveApiKey} 
          />
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          {showWelcome && messages.length === 0 ? (
            <WelcomeMessage />
          ) : (
            <>
              {messages.map((message, index) => (
                <ChatMessage key={index} message={message} />
              ))}
              {isLoading && (
                <div className="flex w-full mb-4 justify-start">
                  <LoadingDots />
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
        
        <div className="p-4 border-t bg-white">
          <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
