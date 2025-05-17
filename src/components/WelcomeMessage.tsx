
import React from 'react';

const WelcomeMessage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <h1 className="text-2xl font-bold mb-4">Welcome to AI Chatbot</h1>
      <p className="text-gray-600 mb-6 max-w-md">
        This is a simple AI chatbot powered by OpenAI's GPT models. To get started,
        enter your OpenAI API key in the settings, then send a message below.
      </p>
      <div className="text-sm bg-gray-50 p-4 rounded-lg border max-w-lg">
        <p className="font-medium mb-2">Quick Tips:</p>
        <ul className="list-disc pl-5 text-left space-y-1">
          <li>Get an API key from <a href="https://platform.openai.com/account/api-keys" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">OpenAI</a></li>
          <li>Enter your API key in the configuration section</li>
          <li>Type your message and press Enter or click Send</li>
          <li>Your API key is stored locally in your browser</li>
        </ul>
      </div>
    </div>
  );
};

export default WelcomeMessage;
