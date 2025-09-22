import React from 'react';
import { BaseIcon, IconProps } from './Icon';

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 18L18 6M6 6l12 12" />
    </BaseIcon>
  );
}
