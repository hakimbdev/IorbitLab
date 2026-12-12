import { z } from 'zod';
export const intakeSchema = z.object({
 kind: z.enum(['project', 'training', 'general', 'careers']),
 name: z.string().trim().min(2, 'Enter your full name.').max(100, 'Use no more than 100 characters.'),
 email: z.string().trim().email('Enter a valid email address.').max(254),
 service: z.string().max(80), courseSlug: z.string().max(120),
 message: z.string().trim().min(20, 'Please include at least 20 characters.').max(4000, 'Keep your message under 4,000 characters.'),
 consent: z.boolean().refine(value => value, 'Please agree to the privacy notice.'),
 website: z.string().max(0, 'Unable to submit this request.'), startedAt: z.number(),
});
export type IntakeValues = z.infer<typeof intakeSchema>;
