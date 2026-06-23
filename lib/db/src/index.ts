import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema/index.js";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("neon.tech") ? { rejectUnauthorized: false } : undefined,
});

export const db = drizzle(pool, { schema });

export * from "./schema/index.js";

export type DbUser = typeof schema.usersTable.$inferSelect;
export type DbSession = typeof schema.sessionsTable.$inferSelect;
export type DbCourse = typeof schema.coursesTable.$inferSelect;
export type DbLesson = typeof schema.lessonsTable.$inferSelect;
