// components/common/Card.tsx
import React from 'react';
import { CardProps } from '@/interfaces';

export const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={`bg-white p-6 rounded-lg shadow-lg ${className}`}>
      {children}
    </div>
  );
};