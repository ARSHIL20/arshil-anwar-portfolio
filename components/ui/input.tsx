import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<'input'>>(function Input(props, ref) {
  return <input {...props} ref={ref} data-slot="input" />;
});
