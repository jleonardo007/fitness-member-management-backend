import { z } from 'zod';
import { IdentificationType, UserRoles } from '@appTypes';

export const CreateUserSchema = z.object({
  email: z.email(),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  identificationType: z.enum(IdentificationType),
  role: z.enum(UserRoles),
  identificationNumber: z.string().regex(/^\d+$/, 'Must contain only numbers').min(5).max(20),
  password: z
    .string()
    .min(8)
    .max(100)
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[!@#$%^&*]/, 'Must contain at least one special character'),
});

export const SigninSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(100),
});

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
export type SigninDto = z.infer<typeof SigninSchema>;
