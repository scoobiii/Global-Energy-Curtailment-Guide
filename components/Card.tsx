
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700 transition-all duration-300 hover:border-cyan-500 hover:shadow-cyan-500/10 ${className}`}>
      {children}
    </div>
  );
};
