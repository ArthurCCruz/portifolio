'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface InputProps {
  type?: 'text' | 'email' | 'password' | 'tel' | 'url';
  name?: string;
  id?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  label?: string;
}

export default function Input({
  type = 'text',
  name,
  id,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  className = '',
  label
}: InputProps) {
  const { colors } = useThemeColors();

  const inputStyles = {
    borderColor: colors.border.secondary,
    backgroundColor: colors.background.card,
    color: colors.text.primary
  };

  const inputElement = (
    <input
      type={type}
      name={name}
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${className}`}
      style={inputStyles}
    />
  );

  if (label) {
    return (
      <div>
        <label 
          htmlFor={id} 
          className="block text-sm font-medium mb-2"
          style={{ color: colors.text.secondary }}
        >
          {label}
        </label>
        {inputElement}
      </div>
    );
  }

  return inputElement;
}
