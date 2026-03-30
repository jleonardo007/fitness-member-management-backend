import dotenv from 'dotenv';
import { z } from 'zod';
import { logger } from './logger';

// Helper to parse comma-separated strings into arrays
const commaSeparated = z.string().transform((val) => val.split(',').map((s) => s.trim()));

const envSchema = z.object({
  // Environment
  NODE_ENV: z.enum(['development', 'production', 'staging', 'test']).default('development'),

  // Server
  PORT: z.coerce.number().int().positive().default(3000),
  API_PREFIX: z.string().default('/api'),
  API_VERSION: z.string().default('V1'),

  // Database
  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive().default(5432),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_NAME: z.string().min(1),

  // JWT
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  JWT_EXPIRES_IN: z.string().regex(/^\d+[smhd]$/, 'Invalid format, e.g: 24h, 7d, 60s'),
  JWT_REFRESH_SECRET: z.string().min(32, 'JWT_REFRESH_SECRET must be at least 32 characters'),
  JWT_REFRESH_EXPIRES_IN: z.string().regex(/^\d+[smhd]$/, 'Invalid format, e.g: 24h, 7d, 60s'),

  // CORS
  CORS_ORIGIN: commaSeparated,
  CORS_CREDENTIALS: z
    .string()
    .transform((val) => val === 'true')
    .pipe(z.boolean())
    .default(true),

  // Cookie config
  COOKIE_HTTP_ONLY: z.coerce.boolean(),
  COOKIE_SECURE: z.coerce.boolean(),
  COOKIE_DOMAIN: z.string().min(1),
  COOKIE_SAME_SITE: z.enum(['strict', 'lax', 'none']),
  ACCESS_COOKIE_MAX_AGE: z.coerce.number().positive(),
  REFRESH_COOKIE_MAX_AGE: z.coerce.number().positive(),

  // Admin Seed
  ADMIN_NAME: z.string().min(2).max(100),
  ADMIN_EMAIL: z.email(),
  ADMIN_PASSWORD: z
    .string()
    .min(8)
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[!@#$%^&*]/, 'Must contain at least one special character'),

  // Encryption
  SALT_ROUNDS: z.coerce.number().int().positive().default(10),

  // Pagination
  DEFAULT_PAGE_SIZE: z.coerce.number().int().positive().default(20),
  MAX_PAGE_SIZE: z.coerce.number().int().positive().default(100),

  // Feature Flags
  ENABLE_SWAGGER: z
    .string()
    .transform((val) => val === 'true')
    .pipe(z.boolean())
    .default(true),
  ENABLE_RATE_LIMITING: z
    .string()
    .transform((val) => val === 'true')
    .pipe(z.boolean())
    .default(true),
  ENABLE_CACHING: z
    .string()
    .transform((val) => val === 'true')
    .pipe(z.boolean())
    .default(true),
  ENABLE_AUDIT_LOG: z
    .string()
    .transform((val) => val === 'true')
    .pipe(z.boolean())
    .default(true),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(): Env {
  dotenv.config();
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const errors = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('\n');

    logger.error('\nInvalid environment variables:\n');
    logger.error(`\n${errors}\n`);
    process.exit(1);
  }

  return result.data;
}

export const env = validateEnv();
