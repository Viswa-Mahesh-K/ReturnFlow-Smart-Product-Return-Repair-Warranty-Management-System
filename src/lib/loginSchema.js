
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Enter a valid email'),

  password: z.string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
});

export default loginSchema;

export const registerSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name cannot exceed 100 characters'),
  email: z.string()
    .min(1, 'Email is required')
    .email('Enter a valid email'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password cannot exceed 72 characters'),
});
