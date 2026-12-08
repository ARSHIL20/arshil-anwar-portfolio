import { z } from 'zod';

const singleLine = /^[^\r\n\u0000-\u001f]*$/;
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(100).regex(singleLine, 'Enter your name on one line.'),
  email: z.string().trim().max(254).email('Enter a valid email address.'),
  subject: z.string().trim().min(3, 'Enter a subject.').max(120).regex(singleLine, 'Enter the subject on one line.'),
  message: z.string().trim().min(15, 'Write at least 15 characters.').max(2500, 'Keep your message under 2,500 characters.'),
  website: z.string().max(0).optional(),
}).strict();

export type ContactMessage = z.infer<typeof contactSchema>;
