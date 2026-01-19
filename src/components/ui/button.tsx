import React from 'react';

type ButtonVariant = 'default' | 'destructive' | 'primary' | 'secondary' | 'ghost';

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  ...props
}) => {
  return (
    <button
      className={`ui-button ui-button-${variant}`}
      {...props}
    />
  );
};