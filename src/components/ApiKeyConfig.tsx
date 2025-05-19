
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from "sonner";

interface ApiKeyConfigProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  onSave: () => void;
}

const API_KEY_STORAGE_KEY = 'sage_openai_api_key';

const ApiKeyConfig: React.FC<ApiKeyConfigProps> = ({ apiKey, onApiKeyChange, onSave }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  // Load API key from localStorage on component mount
  useEffect(() => {
    const savedKey = localStorage.getItem(API_KEY_STORAGE_KEY);
    if (savedKey) {
      onApiKeyChange(savedKey);
    }
  }, [onApiKeyChange]);
  
  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem(API_KEY_STORAGE_KEY, apiKey);
      toast.success('API key saved successfully');
      onSave();
    } else {
      toast.error('Please enter a valid API key');
    }
  };

  return (
    <div className="mb-6 p-4 border rounded-lg bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <h2 className="text-lg font-medium mb-2 dark:text-white">OpenAI API Configuration</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
            OpenAI API Key
          </label>
          <div className="relative">
            <Input
              type={isVisible ? 'text' : 'password'}
              id="apiKey"
              placeholder="Enter your OpenAI API key"
              value={apiKey}
              onChange={(e) => onApiKeyChange(e.target.value)}
              className="pr-24"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-10 top-0 h-full px-2"
              onClick={() => setIsVisible(!isVisible)}
            >
              {isVisible ? 'Hide' : 'Show'}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3"
              onClick={handleSave}
            >
              Save
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">
            Your API key is stored locally in your browser and never sent to our servers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyConfig;
