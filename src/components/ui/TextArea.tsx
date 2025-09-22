'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface TextAreaProps {
  name?: string;
  id?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
  className?: string;
  label?: string;
}

export default function TextArea({
  name,
  id,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  rows = 4,
  className = '',
  label
}: TextAreaProps) {
  const { colors } = useThemeColors();

  const textAreaStyles = {
    borderColor: colors.border.secondary,
    backgroundColor: colors.background.card,
    color: colors.text.primary
  };

  const textAreaElement = (
    <textarea
      name={name}
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      rows={rows}
      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-vertical ${className}`}
      style={textAreaStyles}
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
        {textAreaElement}
      </div>
    );
  }

  return textAreaElement;
}
