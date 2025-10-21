
import { Pool } from 'pg';

let pool: Pool;

if (process.env.NODE_ENV === 'production') {
  pool = new Pool({
    connectionString: process.env.POSTGRES_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });
} else {
  if (!(global as any)._pool) {
    (global as any)._pool = new Pool({
      connectionString: process.env.POSTGRES_URL,
    });
  }
  pool = (global as any)._pool;
}

export const db = pool;
