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
import app from "./app";
import { logger } from "./lib/logger";
import { seedUsers } from "./lib/usersStore";
import { seedArticles } from "./routes/articles";

const rawPort = process.env["PORT"] ?? "8080";
const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

app.listen(port, async (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");

  if (process.env.DATABASE_URL) {
    try {
      await seedUsers();
      await seedArticles();
    } catch (e) {
      logger.error({ err: e }, "Seed failed");
    }
  } else {
    logger.info("DATABASE_URL not set, skipping database seeding.");
  }
});
