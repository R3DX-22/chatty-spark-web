
import React from 'react';
import { Sparkles } from 'lucide-react';

interface LogoProps {
  size?: number;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ size = 32, showText = true }) => {
  return (
    <div className="flex items-center gap-2">
      <div 
        className="flex items-center justify-center rounded-lg text-primary dark:text-white"
        style={{ width: size, height: size }}
      >
        <Sparkles size={size * 0.6} />
      </div>
      
      {showText && (
        <div className="flex items-center">
          <span className="text-xl font-bold dark:text-white">SAGE</span>
          <span className="text-xl font-light ml-1 dark:text-white">AI</span>
        </div>
      )}
    </div>
  );
};

export default Logo;
