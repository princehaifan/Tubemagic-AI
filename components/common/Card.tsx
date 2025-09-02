
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-brand-surface p-6 rounded-lg shadow-xl transition-transform hover:scale-105 duration-300 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
