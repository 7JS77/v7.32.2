import { z } from 'zod';

export const contactFormSchema = z.object({
  name:           z.string().min(2).max(100),
  email:          z.string().email(),
  company:        z.string().max(200).optional(),
  subject:        z.enum(['intermediation', 'trading', 'information', 'general']),
  message:        z.string().min(10).max(5000),
  privacyConsent: z.literal(true, { errorMap: () => ({ message: 'You must accept the privacy policy' }) }),
  honeypot:       z.string().max(0).optional(),
});

export const inquiryFormSchema = z.object({
  name:              z.string().min(2).max(100),
  company:           z.string().min(1).max(200),
  email:             z.string().email(),
  phone:             z.string().max(50).optional(),
  role:              z.enum(['seller', 'buyer', 'broker', 'other']),
  commodityCategory: z.enum(['metals', 'energy', 'agriculture']),
  quantity:          z.string().max(200).optional(),
  incoterm:          z.string().max(100).optional(),
  description:       z.string().min(20).max(5000),
  ndaConsent:        z.literal(true, { errorMap: () => ({ message: 'NDA consent is required' }) }),
  complianceConsent: z.literal(true, { errorMap: () => ({ message: 'Compliance confirmation required' }) }),
  honeypot:          z.string().max(0).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type InquiryFormData = z.infer<typeof inquiryFormSchema>;
