/**
 * @fileoverview Type definitions for the Text Editor Grammar Checker application
 * This file contains JSDoc type definitions used throughout the application
 */

// ============================================================================
// CORE TYPES
// ============================================================================

/**
 * @typedef {Object} User
 * @property {string} id - Unique user identifier (cuid)
 * @property {string} email - User email address (unique)
 * @property {string|null} name - User display name
 * @property {string|null} image - User profile image URL
 * @property {string|null} password - Hashed password (for email/password auth)
 * @property {Date|null} emailVerified - Email verification timestamp
 * @property {Date} createdAt - Account creation timestamp
 * @property {Date} updatedAt - Last update timestamp
 */

/**
 * @typedef {Object} UserSettings
 * @property {string} id - Settings identifier
 * @property {string} userId - Associated user ID
 * @property {'th'|'en'} uiLanguage - UI language preference
 * @property {'none'|'30days'|'90days'} retentionPolicy - Data retention policy
 * @property {boolean} googleDriveLinked - Google Drive integration status
 * @property {Date} createdAt - Settings creation timestamp
 * @property {Date} updatedAt - Last update timestamp
 */

/**
 * @typedef {Object} Document
 * @property {string} id - Document identifier (cuid)
 * @property {string} userId - Owner user ID
 * @property {string} originalText - Original text before checking
 * @property {string|null} correctedText - Corrected text after checking
 * @property {'th'|'en'} language - Text language
 * @property {CheckMode} checkMode - Check mode used
 * @property {CheckResult|null} checkResults - Detailed check results (stored as JSON)
 * @property {boolean} isFavorite - Favorite status
 * @property {Date} createdAt - Creation timestamp
 * @property {Date} updatedAt - Last update timestamp
 */

/**
 * @typedef {'spelling'|'tone'|'grammar'|'clarity'|'formality'} CheckMode
 * Check modes available in the system
 */

/**
 * @typedef {Object} CheckResult
 * @property {Suggestion[]} suggestions - List of suggestions
 * @property {number} totalIssues - Total number of issues found
 * @property {CheckStatistics} statistics - Check statistics
 * @property {string} [processedBy] - Service that processed the check (e.g., 'languagetool', 'openai')
 * @property {number} [processingTime] - Processing time in milliseconds
 */

/**
 * @typedef {Object} CheckStatistics
 * @property {number} errors - Number of errors
 * @property {number} warnings - Number of warnings
 * @property {number} suggestions - Number of suggestions
 */

/**
 * @typedef {Object} Suggestion
 * @property {string} id - Suggestion identifier
 * @property {SuggestionType} type - Suggestion type
 * @property {string} message - Description of the issue
 * @property {string} original - Original text
 * @property {string[]} replacements - Suggested replacements
 * @property {number} offset - Character offset in text
 * @property {number} length - Length of the issue
 * @property {string} reason - Explanation for the suggestion
 * @property {SuggestionSeverity} severity - Issue severity
 * @property {string} [rule] - Rule ID that triggered this suggestion
 * @property {string} [category] - Category of the issue
 */

/**
 * @typedef {'spelling'|'grammar'|'tone'|'clarity'|'formality'|'style'|'punctuation'} SuggestionType
 * Types of suggestions that can be made
 */

/**
 * @typedef {'error'|'warning'|'info'} SuggestionSeverity
 * Severity levels for suggestions
 */

// ============================================================================
// API REQUEST/RESPONSE TYPES
// ============================================================================

/**
 * @typedef {Object} TextCheckRequest
 * @property {string} text - Text to check (max 12,000 characters)
 * @property {'th'|'en'} language - Text language
 * @property {CheckMode} mode - Check mode
 * @property {boolean} [saveToHistory] - Whether to save to history (default: true)
 */

/**
 * @typedef {Object} TextCheckResponse
 * @property {boolean} success - Request success status
 * @property {CheckResult} [data] - Check results (present if success is true)
 * @property {string} [error] - Error message (present if success is false)
 * @property {string} [documentId] - Created document ID if saved to history
 */

/**
 * @typedef {Object} GetModesResponse
 * @property {boolean} success - Request success status
 * @property {CheckModeInfo[]} [data] - Available check modes
 * @property {string} [error] - Error message if failed
 */

/**
 * @typedef {Object} CheckModeInfo
 * @property {CheckMode} id - Mode identifier
 * @property {string} name - Display name
 * @property {string} description - Mode description
 * @property {string[]} supportedLanguages - Supported languages
 * @property {boolean} available - Whether the mode is currently available
 */

/**
 * @typedef {Object} CreateHistoryRequest
 * @property {string} originalText - Original text
 * @property {string} [correctedText] - Corrected text
 * @property {'th'|'en'} language - Text language
 * @property {CheckMode} checkMode - Check mode used
 * @property {CheckResult} checkResults - Check results
 */

/**
 * @typedef {Object} CreateHistoryResponse
 * @property {boolean} success - Request success status
 * @property {Document} [data] - Created document
 * @property {string} [error] - Error message if failed
 */

/**
 * @typedef {Object} GetHistoryRequest
 * @property {number} [page] - Page number (default: 1)
 * @property {number} [limit] - Items per page (default: 20)
 * @property {string} [search] - Search query
 * @property {CheckMode} [mode] - Filter by check mode
 * @property {'th'|'en'} [language] - Filter by language
 * @property {boolean} [favoriteOnly] - Show only favorites
 * @property {string} [sortBy] - Sort field (default: 'createdAt')
 * @property {'asc'|'desc'} [sortOrder] - Sort order (default: 'desc')
 */

/**
 * @typedef {Object} GetHistoryResponse
 * @property {boolean} success - Request success status
 * @property {PaginatedDocuments} [data] - Paginated documents
 * @property {string} [error] - Error message if failed
 */

/**
 * @typedef {Object} PaginatedDocuments
 * @property {Document[]} items - Array of documents
 * @property {number} total - Total number of items
 * @property {number} page - Current page
 * @property {number} totalPages - Total number of pages
 * @property {boolean} hasMore - Whether there are more pages
 */

/**
 * @typedef {Object} UpdateDocumentRequest
 * @property {boolean} [isFavorite] - Update favorite status
 * @property {string} [correctedText] - Update corrected text
 */

/**
 * @typedef {Object} UpdateDocumentResponse
 * @property {boolean} success - Request success status
 * @property {Document} [data] - Updated document
 * @property {string} [error] - Error message if failed
 */

/**
 * @typedef {Object} DeleteDocumentResponse
 * @property {boolean} success - Request success status
 * @property {string} [message] - Success message
 * @property {string} [error] - Error message if failed
 */

/**
 * @typedef {Object} ExportRequest
 * @property {string} documentId - Document to export
 * @property {ExportFormat} format - Export format
 * @property {boolean} [includeOriginal] - Include original text (default: true)
 * @property {boolean} [includeSuggestions] - Include suggestions (default: true)
 */

/**
 * @typedef {'txt'|'docx'|'pdf'|'google-docs'} ExportFormat
 * Available export formats
 */

/**
 * @typedef {Object} ExportResponse
 * @property {boolean} success - Request success status
 * @property {ExportData} [data] - Export data
 * @property {string} [error] - Error message if failed
 */

/**
 * @typedef {Object} ExportData
 * @property {string} [url] - Download URL for file exports
 * @property {string} [googleDocsUrl] - Google Docs URL for Google Docs export
 * @property {string} [filename] - Filename for download
 * @property {string} [mimeType] - MIME type of the exported file
 */

/**
 * @typedef {Object} UpdateSettingsRequest
 * @property {'th'|'en'} [uiLanguage] - UI language preference
 * @property {'none'|'30days'|'90days'} [retentionPolicy] - Data retention policy
 * @property {boolean} [googleDriveLinked] - Google Drive integration status
 */

/**
 * @typedef {Object} UpdateSettingsResponse
 * @property {boolean} success - Request success status
 * @property {UserSettings} [data] - Updated settings
 * @property {string} [error] - Error message if failed
 */

/**
 * @typedef {Object} GetSettingsResponse
 * @property {boolean} success - Request success status
 * @property {UserSettings} [data] - User settings
 * @property {string} [error] - Error message if failed
 */

// ============================================================================
// EXTERNAL SERVICE TYPES
// ============================================================================

/**
 * @typedef {Object} LanguageToolResponse
 * @property {LanguageToolSoftware} software - Software information
 * @property {LanguageToolWarnings} warnings - Warnings about the request
 * @property {LanguageToolLanguage} language - Detected language
 * @property {LanguageToolMatch[]} matches - Array of matches (issues found)
 */

/**
 * @typedef {Object} LanguageToolSoftware
 * @property {string} name - Software name
 * @property {string} version - Software version
 * @property {string} buildDate - Build date
 * @property {number} apiVersion - API version
 * @property {boolean} premium - Whether premium features are available
 */

/**
 * @typedef {Object} LanguageToolWarnings
 * @property {boolean} incompleteResults - Whether results are incomplete
 */

/**
 * @typedef {Object} LanguageToolLanguage
 * @property {string} name - Language name
 * @property {string} code - Language code
 * @property {LanguageToolDetectedLanguage} detectedLanguage - Detected language info
 */

/**
 * @typedef {Object} LanguageToolDetectedLanguage
 * @property {string} name - Detected language name
 * @property {string} code - Detected language code
 * @property {number} confidence - Confidence score (0-1)
 */

/**
 * @typedef {Object} LanguageToolMatch
 * @property {string} message - Error message
 * @property {string} shortMessage - Short error message
 * @property {LanguageToolReplacement[]} replacements - Suggested replacements
 * @property {number} offset - Character offset in text
 * @property {number} length - Length of the error
 * @property {LanguageToolContext} context - Context of the error
 * @property {string} sentence - Sentence containing the error
 * @property {LanguageToolRule} rule - Rule that triggered this match
 */

/**
 * @typedef {Object} LanguageToolReplacement
 * @property {string} value - Replacement text
 */

/**
 * @typedef {Object} LanguageToolContext
 * @property {string} text - Text context
 * @property {number} offset - Offset within context
 * @property {number} length - Length within context
 */

/**
 * @typedef {Object} LanguageToolRule
 * @property {string} id - Rule ID
 * @property {string} description - Rule description
 * @property {string} issueType - Issue type (e.g., 'misspelling', 'grammar')
 * @property {LanguageToolCategory} category - Rule category
 */

/**
 * @typedef {Object} LanguageToolCategory
 * @property {string} id - Category ID
 * @property {string} name - Category name
 */

/**
 * @typedef {Object} OpenAICompletionRequest
 * @property {string} model - Model to use (e.g., 'gpt-4', 'gpt-3.5-turbo')
 * @property {OpenAIMessage[]} messages - Array of messages
 * @property {number} [temperature] - Sampling temperature (0-2)
 * @property {number} [max_tokens] - Maximum tokens to generate
 * @property {number} [top_p] - Nucleus sampling parameter
 * @property {number} [frequency_penalty] - Frequency penalty (-2 to 2)
 * @property {number} [presence_penalty] - Presence penalty (-2 to 2)
 */

/**
 * @typedef {Object} OpenAIMessage
 * @property {'system'|'user'|'assistant'} role - Message role
 * @property {string} content - Message content
 */

/**
 * @typedef {Object} OpenAICompletionResponse
 * @property {string} id - Completion ID
 * @property {string} object - Object type (e.g., 'chat.completion')
 * @property {number} created - Creation timestamp
 * @property {string} model - Model used
 * @property {OpenAIChoice[]} choices - Array of completion choices
 * @property {OpenAIUsage} usage - Token usage information
 */

/**
 * @typedef {Object} OpenAIChoice
 * @property {number} index - Choice index
 * @property {OpenAIMessage} message - Generated message
 * @property {string} finish_reason - Reason for completion finish
 */

/**
 * @typedef {Object} OpenAIUsage
 * @property {number} prompt_tokens - Tokens in prompt
 * @property {number} completion_tokens - Tokens in completion
 * @property {number} total_tokens - Total tokens used
 */

/**
 * @typedef {Object} GoogleDriveCreateRequest
 * @property {string} name - File name
 * @property {string} mimeType - MIME type
 * @property {string[]} [parents] - Parent folder IDs
 */

/**
 * @typedef {Object} GoogleDriveFile
 * @property {string} id - File ID
 * @property {string} name - File name
 * @property {string} mimeType - MIME type
 * @property {string} webViewLink - Web view link
 * @property {string} webContentLink - Download link
 * @property {string} createdTime - Creation time (ISO 8601)
 * @property {string} modifiedTime - Modification time (ISO 8601)
 */

/**
 * @typedef {Object} GoogleDocsCreateRequest
 * @property {string} title - Document title
 */

/**
 * @typedef {Object} GoogleDocsDocument
 * @property {string} documentId - Document ID
 * @property {string} title - Document title
 * @property {GoogleDocsBody} body - Document body
 * @property {string} revisionId - Revision ID
 * @property {string} documentStyle - Document style
 */

/**
 * @typedef {Object} GoogleDocsBody
 * @property {GoogleDocsContent[]} content - Document content
 */

/**
 * @typedef {Object} GoogleDocsContent
 * @property {number} startIndex - Start index
 * @property {number} endIndex - End index
 * @property {GoogleDocsParagraph} [paragraph] - Paragraph content
 */

/**
 * @typedef {Object} GoogleDocsParagraph
 * @property {GoogleDocsElement[]} elements - Paragraph elements
 * @property {Object} paragraphStyle - Paragraph style
 */

/**
 * @typedef {Object} GoogleDocsElement
 * @property {number} startIndex - Start index
 * @property {number} endIndex - End index
 * @property {GoogleDocsTextRun} [textRun] - Text run content
 */

/**
 * @typedef {Object} GoogleDocsTextRun
 * @property {string} content - Text content
 * @property {Object} textStyle - Text style
 */

// ============================================================================
// ERROR TYPES
// ============================================================================

/**
 * @typedef {Object} ApiError
 * @property {string} code - Error code
 * @property {string} message - Error message
 * @property {string} [details] - Additional error details
 * @property {number} [statusCode] - HTTP status code
 */

/**
 * @typedef {Object} ValidationError
 * @property {string} field - Field that failed validation
 * @property {string} message - Validation error message
 * @property {string} [code] - Error code
 */

/**
 * @typedef {Object} ErrorResponse
 * @property {boolean} success - Always false for errors
 * @property {string} error - Error message
 * @property {string} [code] - Error code
 * @property {ValidationError[]} [validationErrors] - Validation errors
 * @property {string} [requestId] - Request ID for tracking
 */

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * @typedef {Object} PaginationParams
 * @property {number} page - Current page number (1-indexed)
 * @property {number} limit - Items per page
 * @property {string} [sortBy] - Field to sort by
 * @property {'asc'|'desc'} [sortOrder] - Sort order
 */

/**
 * @typedef {Object} PaginatedResponse
 * @property {*[]} items - Array of items
 * @property {number} total - Total number of items
 * @property {number} page - Current page
 * @property {number} totalPages - Total number of pages
 * @property {boolean} hasMore - Whether there are more pages
 */

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} success - Request success status
 * @property {*} [data] - Response data (present if success is true)
 * @property {string} [error] - Error message (present if success is false)
 * @property {string} [message] - Additional message
 */

export {}
