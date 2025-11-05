import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { env } from '@/lib/env';
import * as schema from './schema';

// Create Neon HTTP client
const sql = neon(env.DATABASE_URL);

// Initialize Drizzle with schema
export const db = drizzle({ client: sql, schema });

// Export types
export type Database = typeof db;
export * from './schema';
