import { z } from 'zod';

export const hireTalentFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  telephoneNumber: z
    .string()
    .min(10, 'Telephone number must be at least 10 digits.'),
  email: z.string().email({ message: 'Invalid email address.' }),
  companyName: z.string().min(1, 'Company name is required.'),
  jobDescription: z.string().min(1, 'Please tell us what you need.'),
});

export type HireTalentFormData = z.infer<typeof hireTalentFormSchema>;

export const defaultHireTalentForm: HireTalentFormData = {
  name: '',
  email: '',
  telephoneNumber: '',
  companyName: '',
  jobDescription: '',
};
