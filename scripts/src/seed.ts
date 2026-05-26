/**
 * Book My Squad — database seed script
 *
 * Creates all tables (idempotent) and inserts the default users.
 * Run with:  pnpm db:setup
 *
 * Requires DATABASE_URL to be set in the environment (or .env file).
 */
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import bcrypt from "bcryptjs";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const DB_URL = process.env.DATABASE_URL;
if (!DB_URL) {
  console.error("\n❌  DATABASE_URL is not set.\n");
  console.error("    Create a PostgreSQL database and set DATABASE_URL in your environment.");
  console.error("    Example:  export DATABASE_URL=postgresql://user:pass@localhost:5432/bookmysquad\n");
  process.exit(1);
}

const { Pool } = pg;
const pool = new Pool({ connectionString: DB_URL });

async function main() {
  const client = await pool.connect();

  try {
    console.log("📦  Running schema migrations…");
    const sql = readFileSync(join(__dirname, "../../db/schema.sql"), "utf-8");
    await client.query(sql);
    console.log("✅  Tables created / verified.");

    const SALT_ROUNDS = 12;
    const DEFAULT_PASSWORD = "Infinity@123";
    const hash = await bcrypt.hash(DEFAULT_PASSWORD, SALT_ROUNDS);

    const SEED_USERS = [
      { name: "Admin",    email: "bookmysquad0@gmail.com",  role: "admin"  },
      { name: "Vendor",   email: "vendor@bookmysquad.in",   role: "vendor" },
      { name: "Customer", email: "customer@bookmysquad.in", role: "user"   },
    ];

    console.log("\n👤  Seeding default users…");
    for (const u of SEED_USERS) {
      const existing = await client.query(
        "SELECT id FROM users WHERE email = $1",
        [u.email]
      );
      if (existing.rows.length > 0) {
        console.log(`   ⏭  ${u.email} already exists — skipped.`);
      } else {
        await client.query(
          `INSERT INTO users (name, email, password_hash, role)
           VALUES ($1, $2, $3, $4)`,
          [u.name, u.email, hash, u.role]
        );
        console.log(`   ✔  ${u.email}  (${u.role})`);
      }
    }

    console.log("\n🎉  Database setup complete!");
    console.log("\n   Default credentials (change after first login):");
    console.log("   ┌─────────────────────────────────────┬────────────────┐");
    console.log("   │ Email                               │ Password       │");
    console.log("   ├─────────────────────────────────────┼────────────────┤");
    for (const u of SEED_USERS) {
      const email = u.email.padEnd(35);
      console.log(`   │ ${email} │ Infinity@123   │`);
    }
    console.log("   └─────────────────────────────────────┴────────────────┘\n");

  } finally {
    client.release();
    await pool.end();
  }
}

main().catch(err => {
  console.error("\n❌  Seed failed:", err.message);
  process.exit(1);
});
