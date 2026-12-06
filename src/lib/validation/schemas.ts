import { z } from 'zod';

export const applicantProfileSchema = z.object({
  state: z.string().default('Karnataka'),
  district: z.string().default('Belagavi'),
  taluk: z.string().optional(),
  age: z.number().int().min(0).max(120).nullable().optional(),
  gender: z.enum(['male', 'female', 'other', 'prefer_not_to_say']).nullable().optional(),
  social_category: z
    .enum(['general', 'obc', 'sc', 'st', 'minority', 'ews', 'prefer_not_to_say'])
    .nullable()
    .optional(),
  occupations: z.array(z.string()).optional(),
  annual_income: z.number().min(0).max(100_000_000).nullable().optional(),
  ration_card: z.enum(['AAY', 'BPL', 'PHH', 'APL', 'none', 'unknown']).nullable().optional(),
  owns_land: z.boolean().nullable().optional(),
  land_size: z.number().min(0).max(10000).nullable().optional(),
  land_unit: z.enum(['acre', 'guntha', 'hectare']).optional(),
  family_size: z.number().int().min(1).max(30).nullable().optional(),
  has_disability: z.boolean().nullable().optional(),
  is_widow: z.boolean().nullable().optional(),
  is_student: z.boolean().nullable().optional(),
  is_income_tax_payer: z.boolean().nullable().optional(),
  is_govt_employee: z.boolean().nullable().optional(),
  is_gst_filer: z.boolean().nullable().optional(),
});

export const evaluateRequestSchema = z.object({
  profile: applicantProfileSchema,
  locale: z.enum(['en', 'kn']).default('kn'),
  is_helper_mode: z.boolean().optional().default(false),
});

export const aiChatRequestSchema = z.object({
  message: z.string().min(1).max(1000),
  locale: z.enum(['en', 'kn']).default('kn'),
  schemeId: z.string().optional(),
  profileContext: z
    .object({
      district: z.string().optional(),
      occupations: z.array(z.string()).optional(),
      ration_card: z.string().optional(),
    })
    .optional(),
});

export const feedbackSchema = z.object({
  context_type: z.enum(['results', 'scheme', 'assistant', 'general']),
  context_id: z.string().optional(),
  is_helpful: z.boolean(),
  comment: z.string().max(500).optional(),
  locale: z.enum(['en', 'kn']).default('kn'),
});

export const centerReportSchema = z.object({
  center_id: z.string().optional(),
  report_type: z.enum(['new_center', 'correction', 'closed']),
  name: z.string().min(2).max(200),
  taluk: z.string().min(2).max(100),
  details: z.string().min(5).max(1000),
});
