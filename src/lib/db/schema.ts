import {
  bigint,
  date,
  index,
  int,
  mediumtext,
  mysqlTable,
  primaryKey,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

/**
 * Skema database GreatPath (MariaDB/MySQL).
 *
 * Konten kurikulum tidak disimpan di database: kurikulum adalah kode
 * ter-version di `src/content`. Database hanya menyimpan data user,
 * progress belajar, riwayat XP, badge, dan sertifikat.
 */

export const users = mysqlTable(
  "users",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    email: varchar("email", { length: 190 }).notNull(),
    name: varchar("name", { length: 80 }).notNull(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    xp: int("xp", { unsigned: true }).notNull().default(0),
    streakCount: int("streak_count", { unsigned: true }).notNull().default(0),
    longestStreak: int("longest_streak", { unsigned: true })
      .notNull()
      .default(0),
    lastActivityDate: date("last_activity_date", { mode: "string" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (t) => [uniqueIndex("users_email_uq").on(t.email)],
);

/**
 * Sesi login yang aktif. JWT menyimpan id sesi (jti), sehingga session
 * bisa dicabut (logout), dihitung masa berlakunya, dan ditampilkan sebagai
 * riwayat login di dashboard.
 */
export const sessions = mysqlTable(
  "sessions",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    userAgent: varchar("user_agent", { length: 255 }),
    ipAddress: varchar("ip_address", { length: 64 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    lastUsedAt: timestamp("last_used_at").notNull().defaultNow(),
    expiresAt: timestamp("expires_at").notNull(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const lessonProgress = mysqlTable(
  "lesson_progress",
  {
    id: bigint("id", { mode: "number", unsigned: true })
      .autoincrement()
      .primaryKey(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    pathId: varchar("path_id", { length: 32 }).notNull(),
    lessonId: varchar("lesson_id", { length: 64 }).notNull(),
    status: varchar("status", { length: 16 }).notNull().default("in_progress"),
    attempts: int("attempts", { unsigned: true }).notNull().default(0),
    lastCode: mediumtext("last_code"),
    completedAt: timestamp("completed_at"),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (t) => [
    uniqueIndex("lesson_progress_user_lesson_uq").on(t.userId, t.lessonId),
    index("lesson_progress_user_path_idx").on(t.userId, t.pathId),
  ],
);

export const xpEvents = mysqlTable(
  "xp_events",
  {
    id: bigint("id", { mode: "number", unsigned: true })
      .autoincrement()
      .primaryKey(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    amount: int("amount", { unsigned: true }).notNull(),
    source: varchar("source", { length: 64 }).notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("xp_events_user_created_idx").on(t.userId, t.createdAt)],
);

export const badgesEarned = mysqlTable(
  "badges_earned",
  {
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    badgeId: varchar("badge_id", { length: 64 }).notNull(),
    earnedAt: timestamp("earned_at").notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.badgeId] })],
);

export const certificates = mysqlTable(
  "certificates",
  {
    id: bigint("id", { mode: "number", unsigned: true })
      .autoincrement()
      .primaryKey(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    pathId: varchar("path_id", { length: 32 }).notNull(),
    issuedAt: timestamp("issued_at").notNull().defaultNow(),
  },
  (t) => [uniqueIndex("certificates_user_path_uq").on(t.userId, t.pathId)],
);

export type User = typeof users.$inferSelect;
export type LessonProgressRow = typeof lessonProgress.$inferSelect;
