import { PrismaClient } from '@prisma/client'

/**
 * Global Prisma client instance
 * @type {PrismaClient}
 */
const globalForPrisma = global

/**
 * Get or create Prisma client instance
 * Prevents multiple instances in development due to hot reloading
 */
export const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

export default prisma
