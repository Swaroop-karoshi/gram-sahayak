import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_DEFAULT_LOCALE: z.enum(['en', 'kn']).default('kn'),
  NEXT_PUBLIC_SUPABASE_URL: z.string().optional().default(''),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional().default(''),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().default(''),
  GEMINI_API_KEY: z.string().optional().default(''),
  GEMINI_MODEL: z.string().default('gemini-2.5-flash'),
  BOOTSTRAP_ADMIN_EMAIL: z.string().optional().default(''),
  NEXT_PUBLIC_ENABLE_AI_ASSISTANT: z.string().optional().default('true'),
  NEXT_PUBLIC_ENABLE_CENTERS_MAP: z.string().optional().default('true'),
  NEXT_PUBLIC_ENABLE_PWA: z.string().optional().default('true'),
});

export function getEnv() {
  return envSchema.parse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    NEXT_PUBLIC_DEFAULT_LOCALE: process.env.NEXT_PUBLIC_DEFAULT_LOCALE || 'kn',
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
    GEMINI_MODEL: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    BOOTSTRAP_ADMIN_EMAIL: process.env.BOOTSTRAP_ADMIN_EMAIL || '',
    NEXT_PUBLIC_ENABLE_AI_ASSISTANT: process.env.NEXT_PUBLIC_ENABLE_AI_ASSISTANT || 'true',
    NEXT_PUBLIC_ENABLE_CENTERS_MAP: process.env.NEXT_PUBLIC_ENABLE_CENTERS_MAP || 'true',
    NEXT_PUBLIC_ENABLE_PWA: process.env.NEXT_PUBLIC_ENABLE_PWA || 'true',
  });
}

export function isSupabaseConfigured(): boolean {
  const env = getEnv();
  return Boolean(
    env.NEXT_PUBLIC_SUPABASE_URL &&
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      env.NEXT_PUBLIC_SUPABASE_URL.startsWith('http')
  );
}

export function isGeminiConfigured(): boolean {
  const env = getEnv();
  return Boolean(env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim().length > 10);
}
