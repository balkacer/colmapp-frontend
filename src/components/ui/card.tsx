import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, style, ...props }) => {
  return (
    <div
      className="ui-card"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', ...style }}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardContent: React.FC<CardProps> = ({ children, style, ...props }) => {
  return (
    <div
      className="ui-card-content"
      style={{ display: 'flex', flexDirection: 'column', ...style }}
      {...props}
    >
      {children}
    </div>
  );
};