import React from 'react';
import {Button} from './button';

type InputType = 'default' | 'email' | 'password' | 'counter';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: InputType;
}

export const Input: React.FC<InputProps> = ({ ...props }) => {
  switch (props.type) {
    case 'email':
      return <input type="email" className="ui-input" {...props} />;
    case 'password':
      return <input type="password" className="ui-input" {...props} />;
    case 'counter':
      return <InputCounter {...props} />;
    default:
      return <input type='text' className="ui-input" {...props} />;
  }
};

export const InputCounter: React.FC<InputProps> = ({ onChange, value }) => {
  const numericValue = typeof value === 'number' ? value : parseInt(value as string, 10) || 0;
  return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6, marginBottom: 4, background: '#e9e9e9ff', borderRadius: 24, width: 'fit-content', padding: '4px' }}>
    <Button
      type="button"
      onClick={() => onChange && onChange({ target: { value: String(numericValue - 1) } } as unknown as React.ChangeEvent<HTMLInputElement>)}
      disabled={numericValue <= 1}
      style={{ borderRadius: 100, height: 24, width: 24, fontSize: 14, padding: 0 }}
      variant='primary'
    >
      −
    </Button>
    <span style={{ minWidth: 18, textAlign: 'center' }}>
      {value}
    </span>
    <Button
      type="button"
      onClick={() => onChange && onChange({ target: { value: String(numericValue + 1) } } as unknown as React.ChangeEvent<HTMLInputElement>)}
      style={{ borderRadius: 100, height: 24, width: 24, fontSize: 14, padding: 0 }}
      variant='primary'
    >
      +
    </Button>
  </div>;
};
