import Link from "next/link";
import { ArtIcon } from "@/components/ui/icon";
import { buttonClasses } from "@/components/ui/button";
import { formatNumber } from "@/lib/utils";
import { LogoutButton } from "./logout-button";

export interface TopbarUser {
  name: string;
  xp: number;
  streakCount: number;
}

/**
 * Topbar HUD ala PathForge: logo, navigasi, dan statistik gamifikasi
 * (streak, XP) saat user login.
 */
export function Topbar({ user }: { user: TopbarUser | null }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border-primary bg-charcoal/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="GreatPath home">
            <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-cta font-display text-sm font-extrabold text-white shadow-[0_3px_0_0_var(--color-cta-shadow)]">
              GP
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-text-primary">
              Great<span className="text-cyan-bright">Path</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 sm:flex" aria-label="Navigasi utama">
            <Link
              href="/courses"
              className="rounded-control px-3 py-2 text-sm text-secondary transition-colors hover:bg-elevated hover:text-text-primary"
            >
              Katalog
            </Link>
            {user ? (
              <Link
                href="/dashboard"
                className="rounded-control px-3 py-2 text-sm text-secondary transition-colors hover:bg-elevated hover:text-text-primary"
              >
                Dashboard
              </Link>
            ) : null}
          </nav>
        </div>

        {user ? (
          <div className="flex items-center gap-2">
            <span
              className="flex h-9 items-center gap-1.5 rounded-pill border border-streak-orange/25 bg-streak-orange/10 px-2.5 font-mono text-xs font-bold text-streak-orange"
              title="Streak harian"
            >
              <ArtIcon category="gamification" name="streak-flame" size={18} />
              {user.streakCount}
            </span>
            <span
              className="flex h-9 items-center gap-1.5 rounded-pill border border-xp-gold/25 bg-xp-gold/10 px-2.5 font-mono text-xs font-bold text-xp-gold"
              title="Total XP"
            >
              <ArtIcon category="gamification" name="xp-bolt" size={18} />
              {formatNumber(user.xp)}
            </span>
            <span
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border-primary bg-elevated font-display text-sm font-extrabold text-cyan-bright sm:flex"
              title={user.name}
            >
              {user.name.charAt(0).toUpperCase()}
            </span>
            <LogoutButton />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/login" className={buttonClasses("ghost", "sm")}>
              Masuk
            </Link>
            <Link href="/register" className={buttonClasses("primary", "sm")}>
              Mulai gratis
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
