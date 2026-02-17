/**
 * Helper utility functions
 */

/**
 * Format date to locale string
 * @param {Date|string} date - Date to format
 * @param {string} locale - Locale string (default: 'th-TH')
 * @returns {string} Formatted date string
 */
export function formatDate(date, locale = 'th-TH') {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format date and time to locale string
 * @param {Date|string} date - Date to format
 * @param {string} locale - Locale string (default: 'th-TH')
 * @returns {string} Formatted date and time string
 */
export function formatDateTime(date, locale = 'th-TH') {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix to add (default: '...')
 * @returns {string} Truncated text
 */
export function truncateText(text, maxLength, suffix = '...') {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength - suffix.length) + suffix
}

/**
 * Count words in text
 * @param {string} text - Text to count words
 * @returns {number} Word count
 */
export function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length
}

/**
 * Count characters in text
 * @param {string} text - Text to count characters
 * @returns {number} Character count
 */
export function countCharacters(text) {
  return text.length
}

/**
 * Generate a random ID
 * @param {number} length - Length of ID (default: 8)
 * @returns {string} Random ID
 */
export function generateId(length = 8) {
  return Math.random()
    .toString(36)
    .substring(2, 2 + length)
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Check if text is Thai
 * @param {string} text - Text to check
 * @returns {boolean} True if text contains Thai characters
 */
export function isThaiText(text) {
  return /[\u0E00-\u0E7F]/.test(text)
}

/**
 * Detect language from text
 * @param {string} text - Text to analyze
 * @returns {'th'|'en'} Detected language
 */
export function detectLanguage(text) {
  return isThaiText(text) ? 'th' : 'en'
}

/**
 * Sleep for specified milliseconds
 * @param {number} ms - Milliseconds to sleep
 * @returns {Promise<void>}
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
