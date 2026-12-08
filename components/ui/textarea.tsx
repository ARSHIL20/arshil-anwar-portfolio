import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<'textarea'>>(function Textarea(props, ref) {
  return <textarea {...props} ref={ref} data-slot="textarea" />;
});
