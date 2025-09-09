// components/common/Button.tsx
import React from 'react';
import { ButtonProps } from '@/interfaces';

const Button: React.FC<ButtonProps> = ({
  label,
  type = 'button',
  disabled = false,
  onClick,
  className = '',
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-6 py-3 rounded-md text-white font-bold transition-transform transform hover:scale-105
        ${disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}
        ${className}
      `}
    >
      {label}
    </button>
  );
};

export { Button };