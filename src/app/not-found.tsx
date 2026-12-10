import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center px-4 py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-node border border-border-primary bg-elevated text-cyan-bright">
        <Icon name="search-catalog" size={26} />
      </span>
      <h1 className="mt-5 font-display text-3xl font-extrabold text-text-primary">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-secondary">
        Link-nya mungkin salah, atau halaman ini sudah dipindah. Coba mulai dari
        katalog learning path.
      </p>
      <div className="mt-6 flex gap-2">
        <ButtonLink href="/courses">Lihat katalog</ButtonLink>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-button px-5 font-display text-sm font-bold text-secondary transition-colors hover:bg-elevated hover:text-text-primary"
        >
          Ke beranda
        </Link>
      </div>
    </div>
  );
}
