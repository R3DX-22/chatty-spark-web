
import React from 'react';

const LoadingDots: React.FC = () => {
  return (
    <div className="flex space-x-1 items-center px-4 py-3 bg-chatbot-assistant dark:bg-gray-700 rounded-2xl rounded-tl-none max-w-[80%]">
      <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse-dots"></div>
      <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse-dots" style={{ animationDelay: '0.2s' }}></div>
      <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse-dots" style={{ animationDelay: '0.4s' }}></div>
    </div>
  );
};

export default LoadingDots;
