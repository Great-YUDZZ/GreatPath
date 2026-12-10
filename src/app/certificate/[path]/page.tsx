import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { PrintButton } from "@/components/learn/print-button";
import { ArtIcon } from "@/components/ui/icon";
import { requireUser } from "@/lib/auth/guards";
import {
  getCertificateIssuedAt,
  getCompletedLessonIds,
} from "@/lib/db/queries";
import { computePathCompletion, getPath, getPathTotals } from "@/lib/content/loader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string }>;
}): Promise<Metadata> {
  const { path: slug } = await params;
  const path = getPath(slug);
  return { title: `Sertifikat ${path?.title ?? ""}` };
}

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  const { path: slug } = await params;
  const path = getPath(slug);
  if (!path) notFound();

  const user = await requireUser();
  const completed = await getCompletedLessonIds(user.id);
  const completion = computePathCompletion(path, completed);
  if (!completion.isComplete) redirect(`/courses/${path.id}`);

  const totals = getPathTotals(path);
  const issuedAt =
    (await getCertificateIssuedAt(user.id, path.id)) ?? new Date();
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(issuedAt);
  const serial = `GP-${path.id.toUpperCase()}-${user.id.slice(0, 8).toUpperCase()}`;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-text-primary">
            Sertifikatmu
          </h1>
          <p className="text-sm text-secondary">
            Selesaikan path, buktikan konsistensinya.
          </p>
        </div>
        <PrintButton />
      </div>

      {/* Lembar sertifikat: gaya kertas terang supaya enak dicetak */}
      <article className="certificate-sheet relative overflow-hidden rounded-card border border-border-primary bg-[#F7F5F0] p-8 text-[#141413] sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 40% at 50% 0%, rgba(22,110,150,0.10) 0%, transparent 70%)",
          }}
        />
        <div className="relative flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#166E96] font-display text-xs font-extrabold text-white">
              GP
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              Great<span className="text-[#166E96]">Path</span>
            </span>
          </div>

          <p className="mt-8 font-mono text-[10px] font-bold tracking-[0.3em] text-[#166E96] uppercase">
            Sertifikat penyelesaian
          </p>
          <h2 className="mt-2 max-w-xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            {path.title}
          </h2>

          <div className="my-7 h-[2px] w-24 bg-[#141413]/15" />

          <p className="text-xs text-[#474542]">Diberikan kepada</p>
          <p className="mt-1 font-display text-4xl font-extrabold sm:text-5xl">
            {user.name}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#474542]">
            yang telah menyelesaikan seluruh {totals.lessons} lesson dan{" "}
            {totals.stages} stage pada learning path {path.title}, termasuk
            semua latihan kode dan test case.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
            <div className="text-left">
              <p className="font-mono text-[9px] tracking-wider text-[#5B5854] uppercase">
                Tanggal
              </p>
              <p className="mt-0.5 font-display text-sm font-bold">{formattedDate}</p>
            </div>
            <div className="text-left">
              <p className="font-mono text-[9px] tracking-wider text-[#5B5854] uppercase">
                Nomor sertifikat
              </p>
              <p className="mt-0.5 font-mono text-xs font-bold">{serial}</p>
            </div>
            <div className="text-left">
              <p className="font-mono text-[9px] tracking-wider text-[#5B5854] uppercase">
                Total XP
              </p>
              <p className="mt-0.5 font-display text-sm font-bold">{totals.xp} XP</p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 opacity-90">
            <ArtIcon category="badges" name="badge-path-graduate" size={56} />
            <ArtIcon category="badges" name="badge-first-code" size={40} />
          </div>
        </div>
      </article>

      <p className="mt-4 text-center text-xs text-muted no-print">
        Sertifikat ini terhubung ke akunmu, satu per path.
      </p>
    </div>
  );
}
