import React from 'react';

export interface IconProps {
  className?: string;
  size?: number | string;
  color?: string;
  strokeWidth?: number;
  fill?: string;
  stroke?: string;
}

export interface BaseIconProps extends IconProps {
  children: React.ReactNode;
  viewBox?: string;
}

export function BaseIcon({ 
  className = '', 
  size = 24, 
  strokeWidth = 2,
  fill = 'none',
  stroke = 'currentColor',
  viewBox = '0 0 24 24',
  children 
}: BaseIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={viewBox}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}
