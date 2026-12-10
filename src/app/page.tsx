import type { Metadata } from "next";
import { Faq } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import {
  FeatureGrid,
  FinalCta,
  HowItWorks,
  PathPreview,
} from "@/components/landing/sections";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  description:
    "GreatPath: learning path coding interaktif untuk Python dan JavaScript. Tulis kode langsung di browser, validasi otomatis, XP, streak, dan badge.",
};

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-cyan-bright uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-2xl font-extrabold text-text-primary sm:text-3xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
          {text}
        </p>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Kenapa GreatPath"
            title="Belajar sambil menulis kode, bukan sambil menonton"
            text="Setiap konsep langsung dipakai di latihan. Kamu membaca sedikit, mengerjakan banyak, dan mendapat feedback instan dari test case."
          />
          <FeatureGrid />
        </Reveal>

        <Reveal className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Learning path"
            title="Mulai dari jalur yang jelas"
            text="Tiap path tersusun bertingkat: satu lesson selesai, lesson berikutnya terbuka. Tidak bingung harus belajar apa next."
          />
          <PathPreview />
        </Reveal>

        <Reveal className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Cara kerja"
            title="Tiga langkah, repetisi tiap hari"
          />
          <HowItWorks />
        </Reveal>

        <Reveal className="py-16 sm:py-20">
          <SectionHeading eyebrow="FAQ" title="Pertanyaan yang sering muncul" />
          <Faq />
        </Reveal>

        <Reveal className="pb-20">
          <FinalCta />
        </Reveal>
      </div>
    </>
  );
}
