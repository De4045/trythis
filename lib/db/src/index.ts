import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const envPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../.env",
);
dotenv.config({ path: envPath });
if (!process.env.DATABASE_URL) {
  dotenv.config();
}
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

export * from "./schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL && process.env.NODE_ENV === "production") {
  throw new Error("DATABASE_URL must be set in production.");
}

if (!process.env.DATABASE_URL) {
  console.warn(
    "[db] DATABASE_URL not set — database features (auth, bookings) will be unavailable. " +
    "Vendor/venue browsing works without a database."
  );
}

export const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : null;

export const db = pool
  ? drizzle(pool, { schema })
  : null;
