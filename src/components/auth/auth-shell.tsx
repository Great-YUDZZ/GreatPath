import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

/** Kerangka halaman auth: kartu terpusat dengan sentuhan PathForge. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 py-16 sm:py-24">
      <Link href="/" className="mb-8 flex items-center justify-center gap-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-button bg-cta font-display text-sm font-extrabold text-white shadow-[0_3px_0_0_var(--color-cta-shadow)]">
          GP
        </span>
        <span className="font-display text-xl font-extrabold text-text-primary">
          Great<span className="text-cyan-bright">Path</span>
        </span>
      </Link>

      <div className="rounded-card border border-border-primary bg-graphite p-6 sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-node border border-border-primary bg-elevated text-cyan-bright">
            <Icon name="certificate-award" size={24} />
          </span>
          <h1 className="font-display text-2xl font-extrabold text-text-primary">
            {title}
          </h1>
          <p className="mt-1 text-sm text-secondary">{subtitle}</p>
        </div>
        {children}
      </div>

      <p className="mt-6 text-center text-sm text-secondary">{footer}</p>
    </div>
  );
}
