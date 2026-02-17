import { z } from 'zod'
import { MAX_TEXT_LENGTH, CHECK_MODES, LANGUAGES } from './constants'

/**
 * Validation schemas using Zod
 */

// Text check request schema
export const textCheckSchema = z.object({
  text: z
    .string()
    .min(1, 'Text is required')
    .max(MAX_TEXT_LENGTH, `Text must not exceed ${MAX_TEXT_LENGTH} characters`),
  language: z.enum([LANGUAGES.THAI, LANGUAGES.ENGLISH]),
  mode: z.enum(Object.values(CHECK_MODES)),
})

// User registration schema
export const userRegistrationSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
})

// User settings schema
export const userSettingsSchema = z.object({
  uiLanguage: z.enum([LANGUAGES.THAI, LANGUAGES.ENGLISH]),
  retentionPolicy: z.enum(['none', '30days', '90days']),
})

// Export request schema
export const exportRequestSchema = z.object({
  documentId: z.string().cuid(),
  format: z.enum(['txt', 'docx', 'pdf']),
})
