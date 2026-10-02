import { PrismaClient } from "@prisma/client"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

const createPrismaClient = () => {
  const connectionString = process.env.DATABASE_URL
  
  if ( ! connectionString ) {
    throw new Error( 'DATABASE_URL is not set' )
  }
}
