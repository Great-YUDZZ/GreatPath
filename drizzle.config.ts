import type { Config } from "drizzle-kit";

export default {
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    url:
      process.env.DATABASE_URL ??
      "mysql://greatpath:CHANGE_ME@127.0.0.1:3306/greatpath_db",
  },
} satisfies Config;
