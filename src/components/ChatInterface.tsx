
import React, { useState, useRef, useEffect } from 'react';
import ChatMessage, { Message } from './ChatMessage';
import ChatInput from './ChatInput';
import LoadingDots from './LoadingDots';
import WelcomeMessage from './WelcomeMessage';
import ApiKeyConfig from './ApiKeyConfig';
import { getChatCompletion } from '@/services/api';
import { toast } from "sonner";
import { useTheme } from '@/hooks/useTheme';
import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from './Logo';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showApiConfig, setShowApiConfig] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const { theme, toggleTheme } = useTheme();

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;
    
    if (!apiKey && !localStorage.getItem('sage_openai_api_key')) {
      toast.error('Please set your OpenAI API key first');
      setShowApiConfig(true);
      return;
    }
    
    setShowWelcome(false);
    
    // Add user message to chat
    const userMessage: Message = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    
    setIsLoading(true);
    
    try {
      // Send all messages for context
      const assistantMessage = await getChatCompletion([...messages, userMessage]);
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      // Error handling is done in the API service
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveApiKey = () => {
    setShowApiConfig(false);
  };

  const toggleApiConfig = () => {
    setShowApiConfig(!showApiConfig);
  };

  return (
    <div className="flex flex-col h-screen bg-chatbot-background dark:bg-gray-900 transition-colors">
      <header className="p-4 border-b bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors">
        <div className="flex justify-between items-center max-w-4xl mx-auto">
          <Logo />
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={toggleApiConfig}
              className="text-xs"
            >
              API Key
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme} 
              className="rounded-full"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>
      
      <div className="flex-1 overflow-hidden flex flex-col max-w-4xl mx-auto w-full">
        {showApiConfig && (
          <div className="px-4 pt-4">
            <ApiKeyConfig 
              apiKey={apiKey} 
              onApiKeyChange={setApiKey} 
              onSave={handleSaveApiKey}
            />
          </div>
        )}
        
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
        
        <div className="p-4 border-t bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors">
          <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
