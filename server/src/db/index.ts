import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema.js';
import dotenv from 'dotenv';
dotenv.config();

let db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (db) return db;
  try {
    const pool = mysql.createPool({
      uri: process.env.DATABASE_URL,
      waitForConnections: true,
      connectionLimit: 10,
    });
    db = drizzle(pool, { schema, mode: 'default' });
    return db;
  } catch (err) {
    console.warn('[DB] Connection failed — running in demo mode:', err);
    return null;
  }
}

export { schema };
