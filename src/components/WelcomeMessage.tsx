
import React from 'react';
import Logo from './Logo';

const WelcomeMessage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <div className="mb-6">
        <Logo size={80} />
      </div>
      <h1 className="text-2xl font-bold mb-4 dark:text-white">Hello, I am College Major Project AI</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md">
        How can I assist you today?
      </p>
      <div className="text-sm bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border dark:border-gray-600 max-w-lg dark:text-gray-200">
        <p className="font-medium mb-2">Quick Tips:</p>
        <ul className="list-disc pl-5 text-left space-y-1">
          <li>Ask me any question</li>
          <li>Request information on specific topics</li>
          <li>Get help with problem solving</li>
          <li>Ask me to explain concepts</li>
        </ul>
      </div>
    </div>
  );
};

export default WelcomeMessage;
