import { NextResponse } from 'next/server'

/**
 * API helper functions for Next.js API routes
 */

/**
 * Create a success response
 * @param {*} data - Response data
 * @param {number} status - HTTP status code (default: 200)
 * @returns {NextResponse} Next.js response object
 */
export function successResponse(data, status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
    },
    { status }
  )
}

/**
 * Create an error response
 * @param {string} message - Error message
 * @param {number} status - HTTP status code (default: 400)
 * @param {*} details - Additional error details
 * @returns {NextResponse} Next.js response object
 */
export function errorResponse(message, status = 400, details = null) {
  return NextResponse.json(
    {
      success: false,
      error: message,
      details,
    },
    { status }
  )
}

/**
 * Handle API errors and return appropriate response
 * @param {Error} error - Error object
 * @returns {NextResponse} Next.js response object
 */
export function handleApiError(error) {
  console.error('API Error:', error)

  // Validation errors
  if (error.name === 'ZodError') {
    return errorResponse('Validation error', 400, error.errors)
  }

  // Database errors
  if (error.code === 'P2002') {
    return errorResponse('Resource already exists', 409)
  }

  if (error.code === 'P2025') {
    return errorResponse('Resource not found', 404)
  }

  // Authentication errors
  if (error.message.includes('Unauthorized')) {
    return errorResponse('Unauthorized', 401)
  }

  // Rate limit errors
  if (error.message.includes('Rate limit')) {
    return errorResponse('Rate limit exceeded', 429)
  }

  // Default error
  return errorResponse(
    error.message || 'Internal server error',
    error.status || 500
  )
}

/**
 * Validate request method
 * @param {Request} request - Request object
 * @param {string[]} allowedMethods - Array of allowed HTTP methods
 * @returns {boolean} True if method is allowed
 */
export function validateMethod(request, allowedMethods) {
  return allowedMethods.includes(request.method)
}

/**
 * Get user session from request
 * @param {Request} request - Request object
 * @returns {Promise<Object|null>} User session or null
 */
export async function getSession(request) {
  // This will be implemented with NextAuth.js
  // Placeholder for now
  return null
}

/**
 * Require authentication for API route
 * @param {Request} request - Request object
 * @returns {Promise<Object>} User session
 * @throws {Error} If not authenticated
 */
export async function requireAuth(request) {
  const session = await getSession(request)
  if (!session) {
    throw new Error('Unauthorized')
  }
  return session
}

/**
 * Parse JSON body from request
 * @param {Request} request - Request object
 * @returns {Promise<*>} Parsed JSON body
 */
export async function parseBody(request) {
  try {
    return await request.json()
  } catch (error) {
    throw new Error('Invalid JSON body')
  }
}

/**
 * Get query parameters from request
 * @param {Request} request - Request object
 * @returns {Object} Query parameters object
 */
export function getQueryParams(request) {
  const { searchParams } = new URL(request.url)
  return Object.fromEntries(searchParams.entries())
}
