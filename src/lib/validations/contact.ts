import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(100, { message: 'Name must be under 100 characters.' }),
  email: z.string().trim().email({ message: 'Please provide a valid email address.' }),
  subject: z
    .string()
    .trim()
    .min(3, { message: 'Subject must be at least 3 characters.' })
    .max(150, { message: 'Subject must be under 150 characters.' }),
  message: z
    .string()
    .trim()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(2000, { message: 'Message must be under 2000 characters.' }),
  website: z.string().max(0, { message: 'Spam detected.' }).optional().default(''),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
