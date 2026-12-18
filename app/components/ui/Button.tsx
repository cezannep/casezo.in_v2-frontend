import React from 'react';

interface Props {
  children: React.ReactNode;
  type: 'submit' | 'reset' | 'button';
  className?: string;
  onclick?: () => void;
  disabled?: boolean;
}

const Button = ({ className, type, onclick, disabled, children }: Props) => {
  return (
    <button
      type={type}
      onClick={onclick}
      disabled={disabled}
      className={
        'w-full h-12 border border-white rounded-lg text-white text-sm font-medium hover:bg-white hover:text-black transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ' +
        (className ?? '')
      }
    >
      {children}
    </button>
  );
};

export default Button;
