/**
 * Application constants
 */

// Text processing limits
export const MAX_TEXT_LENGTH = 12000

// Check modes
export const CHECK_MODES = {
  SPELLING: 'spelling',
  TONE: 'tone',
  GRAMMAR: 'grammar',
  CLARITY: 'clarity',
  FORMALITY: 'formality',
}

// Supported languages
export const LANGUAGES = {
  THAI: 'th',
  ENGLISH: 'en',
}

// Retention policies
export const RETENTION_POLICIES = {
  NONE: 'none',
  THIRTY_DAYS: '30days',
  NINETY_DAYS: '90days',
}

// Export formats
export const EXPORT_FORMATS = {
  TXT: 'txt',
  DOCX: 'docx',
  PDF: 'pdf',
}

// Rate limiting
export const RATE_LIMIT_PER_DAY = parseInt(
  process.env.RATE_LIMIT_PER_DAY || '100',
  10
)

// API endpoints
export const API_ENDPOINTS = {
  CHECK: '/api/check',
  HISTORY: '/api/history',
  EXPORT: '/api/export',
  MODES: '/api/modes',
}
