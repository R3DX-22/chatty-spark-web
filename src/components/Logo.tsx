
import React from 'react';

interface LogoProps {
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ size = 32 }) => {
  return (
    <div 
      className="flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white font-bold" 
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      SAGE
    </div>
  );
};

export default Logo;
