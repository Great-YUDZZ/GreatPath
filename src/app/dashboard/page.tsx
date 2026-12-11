import type { Metadata } from "next";
import Link from "next/link";
import { ArtIcon, Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { requireUser } from "@/lib/auth/guards";
import { readSession } from "@/lib/auth/cookies";
import {
  getActiveSessions,
  getCompletedLessonIds,
  getUserBadgeIds,
  getUserCertificatePathIds,
} from "@/lib/db/queries";
import { BADGES } from "@/lib/gamification/badges";
import {
  computePathCompletion,
  getFlatLessons,
  getPaths,
  getPathTotals,
} from "@/lib/content/loader";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

function describeUserAgent(ua: string | null): string {
  if (!ua) return "Perangkat tidak dikenal";
  const browser = ua.includes("Edg/")
    ? "Edge"
    : ua.includes("Firefox/")
      ? "Firefox"
      : ua.includes("Chrome/")
        ? "Chrome"
        : ua.includes("Safari/")
          ? "Safari"
          : "Browser";
  const os = ua.includes("Windows")
    ? "Windows"
    : ua.includes("Android")
      ? "Android"
      : ua.includes("iPhone") || ua.includes("iPad")
        ? "iOS"
        : ua.includes("Mac OS")
          ? "macOS"
          : ua.includes("Linux")
            ? "Linux"
            : "";
  return os ? `${browser} · ${os}` : browser;
}

const dateTimeFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

export default async function DashboardPage() {
  const user = await requireUser();
  const completed = await getCompletedLessonIds(user.id);
  const earnedBadges = await getUserBadgeIds(user.id);
  const certifiedPaths = await getUserCertificatePathIds(user.id);
  const session = await readSession();
  const activeSessions = await getActiveSessions(user.id);

  const stats = [
    { label: "Total XP", value: formatNumber(user.xp), icon: "xp-bolt" as const, color: "text-xp-gold" },
    { label: "Streak", value: `${user.streakCount} hari`, icon: "streak-flame" as const, color: "text-streak-orange" },
    { label: "Streak terbaik", value: `${user.longestStreak} hari`, icon: "streak-freeze" as const, color: "text-freeze-ice" },
    { label: "Lesson selesai", value: String(completed.size), icon: "trophy-league" as const, color: "text-success" },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-text-primary sm:text-4xl">
          Halo, {user.name}
        </h1>
        <p className="mt-1 text-sm text-secondary">
          Ini rangkuman perjalanan belajarmu. Sedikit tiap hari lebih baik dari banyak sekali lalu berhenti.
        </p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-card border border-border-primary bg-graphite p-4">
            <span className={`inline-flex ${stat.color}`}>
              <ArtIcon category="gamification" name={stat.icon} size={24} />
            </span>
            <p className="mt-2 font-display text-xl font-extrabold text-text-primary">
              {stat.value}
            </p>
            <p className="text-[11px] text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Paths */}
      <section className="mt-10">
        <h2 className="mb-4 font-display text-lg font-extrabold text-text-primary">
          Learning path
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {getPaths().map((path) => {
            const totals = getPathTotals(path);
            const completion = computePathCompletion(path, completed);
            const flat = getFlatLessons(path);
            const current = flat.find((f) => !completed.has(f.lesson.id));

            return (
              <article key={path.id} className="rounded-card border border-border-primary bg-graphite p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <ArtIcon category="tracks" name={path.trackIcon} size={28} />
                    <div>
                      <h3 className="font-display text-base font-extrabold text-text-primary">
                        {path.title}
                      </h3>
                      <p className="font-mono text-[11px] text-muted">
                        {completion.completedLessons}/{totals.lessons} lesson · {completion.completedStages}/{totals.stages} stage
                      </p>
                    </div>
                  </div>
                  <ProgressRing
                    value={completion.completedLessons}
                    total={totals.lessons}
                    size={48}
                    strokeWidth={5}
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {current ? (
                    <ButtonLink href={`/learn/${path.id}/${current.lesson.id}`} size="sm">
                      Lanjut belajar
                    </ButtonLink>
                  ) : (
                    <ButtonLink href={`/courses/${path.id}`} size="sm" variant="gold">
                      Path selesai
                    </ButtonLink>
                  )}
                  <Link
                    href={`/courses/${path.id}`}
                    className="font-display text-xs font-bold text-muted hover:text-text-primary"
                  >
                    Lihat roadmap
                  </Link>
                  {certifiedPaths.has(path.id) ? (
                    <Link
                      href={`/certificate/${path.id}`}
                      className="font-display text-xs font-bold text-xp-gold hover:underline"
                    >
                      Sertifikat
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Badges */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold text-text-primary">
            Badge
          </h2>
          <span className="font-mono text-[11px] text-muted">
            {earnedBadges.size}/{BADGES.length} terkumpul
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {BADGES.map((badge) => {
            const earned = earnedBadges.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center rounded-card border p-4 text-center ${
                  earned
                    ? "border-xp-gold/30 bg-graphite"
                    : "border-border-primary bg-graphite/60"
                }`}
              >
                <span className={earned ? "" : "opacity-25 grayscale"}>
                  <ArtIcon category="badges" name={badge.icon} size={52} />
                </span>
                <p className={`mt-2 font-display text-xs font-bold ${earned ? "text-text-primary" : "text-muted"}`}>
                  {badge.name}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-muted">
                  {badge.description}
                </p>
                {earned ? (
                  <span className="mt-2 inline-flex items-center gap-1 font-mono text-[9px] text-xp-gold">
                    <Icon name="check-complete" size={10} /> dimiliki
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Riwayat login */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold text-text-primary">
            Riwayat login
          </h2>
          <span className="font-mono text-[11px] text-muted">
            {activeSessions.length} sesi aktif
          </span>
        </div>
        <div className="divide-y divide-border-primary rounded-card border border-border-primary bg-graphite">
          {activeSessions.length === 0 ? (
            <p className="p-5 text-sm text-muted">Belum ada sesi tercatat.</p>
          ) : (
            activeSessions.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-border-primary bg-elevated text-cyan-bright">
                    <Icon name="terminal-cli" size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-display text-xs font-bold text-text-primary">
                      {describeUserAgent(item.userAgent)}
                      {session?.jti === item.id ? (
                        <span className="rounded-pill border border-cyan-bright/30 bg-cyan-bright/10 px-2 py-0.5 font-display text-[9px] font-bold text-cyan-bright">
                          Sesi ini
                        </span>
                      ) : null}
                    </p>
                    <p className="font-mono text-[10px] text-muted">
                      {item.ipAddress ?? "IP tidak tercatat"} · aktif{" "}
                      {dateTimeFormat.format(item.lastUsedAt)}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-muted">
                  masuk {dateTimeFormat.format(item.createdAt)}
                </span>
              </div>
            ))
          )}
        </div>
        <p className="mt-2 text-[11px] text-muted">
          Sesi berlaku 30 hari sejak login. Logout mencabut sesi di perangkat
          ini, bukan di perangkat lain.
        </p>
      </section>
    </div>
  );
}
