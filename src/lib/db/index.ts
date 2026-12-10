import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

/**
 * Satu connection pool dipakai bersama seluruh server.
 * Di mode development, pool disimpan di globalThis agar hot reload
 * tidak membuka koneksi baru terus-menerus.
 */

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL belum diset. Salin .env.example ke .env.local lalu isi kredensial MariaDB.",
  );
}

const globalForDb = globalThis as unknown as { greatpathPool?: mysql.Pool };

const pool =
  globalForDb.greatpathPool ??
  mysql.createPool({
    uri: databaseUrl,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: "utf8mb4",
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.greatpathPool = pool;
}

export const db = drizzle(pool, { schema, mode: "default" });
export { pool };
