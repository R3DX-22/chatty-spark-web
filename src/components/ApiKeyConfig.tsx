
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ApiKeyConfigProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  onSave: () => void;
}

const ApiKeyConfig: React.FC<ApiKeyConfigProps> = ({ apiKey, onApiKeyChange, onSave }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="mb-6 p-4 border rounded-lg bg-white shadow-sm">
      <h2 className="text-lg font-medium mb-2">API Configuration</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-1">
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
              onClick={onSave}
            >
              Save
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Your API key is stored locally in your browser and never sent to our servers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyConfig;
