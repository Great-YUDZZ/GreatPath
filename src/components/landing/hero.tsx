"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { ArtIcon } from "@/components/ui/icon";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero landing: entrance timeline GSAP (badge, judul, CTA, code window),
 * elemen melayang di sekitar code window, dan parallax ringan saat scroll.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = scope.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(
      { reduce: "(prefers-reduced-motion: reduce)" },
      (context) => {
        const reduce = Boolean(context.conditions?.reduce);

        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: reduce ? 0 : 0.8 },
        });
        tl.from("[data-hero-badge]", { y: 14, autoAlpha: 0 })
          .from(
            "[data-hero-line]",
            { y: 32, autoAlpha: 0, stagger: 0.09 },
            "-=0.5",
          )
          .from("[data-hero-copy]", { y: 18, autoAlpha: 0 }, "-=0.5")
          .from(
            "[data-hero-cta]",
            { y: 14, autoAlpha: 0, stagger: 0.08 },
            "-=0.45",
          )
          .from(
            "[data-hero-window]",
            { y: 36, autoAlpha: 0, scale: 0.97 },
            "-=0.6",
          )
          .from(
            "[data-hero-float]",
            { scale: 0.8, autoAlpha: 0, stagger: 0.1 },
            "-=0.4",
          );

        if (!reduce) {
          gsap.to("[data-hero-float]", {
            y: -9,
            repeat: -1,
            yoyo: true,
            duration: 2.4,
            ease: "sine.inOut",
            stagger: 0.35,
          });

          gsap.to("[data-hero-window]", {
            y: 26,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden border-b border-border-primary"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 65% 10%, rgba(56,189,242,0.10) 0%, transparent 70%), radial-gradient(40% 40% at 10% 30%, rgba(252,173,0,0.05) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #3B3E41 1px, transparent 1.5px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(70% 60% at 50% 0%, black 0%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(70% 60% at 50% 0%, black 0%, transparent 80%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <span
            data-hero-badge
            className="inline-flex items-center gap-2 rounded-pill border border-cyan-bright/25 bg-cyan-bright/10 px-3 py-1.5 font-display text-xs font-bold text-cyan-bright"
          >
            <ArtIcon category="gamification" name="level-star" size={14} />
            Praktek langsung, bukan cuma baca teori
          </span>

          <h1 className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            <span data-hero-line className="block">
              Belajar coding,
            </span>
            <span data-hero-line className="block">
              satu baris kode
            </span>
            <span data-hero-line className="block text-cyan-bright">
              setiap hari.
            </span>
          </h1>

          <p
            data-hero-copy
            className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg"
          >
            GreatPath membuat kamu menulis kode sungguhan dari lesson pertama.
            Setiap tahap punya penjelasan singkat, latihan yang divalidasi
            otomatis, hint bertingkat, dan progress yang tersimpan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span data-hero-cta>
              <ButtonLink href="/courses" size="lg">
                Mulai belajar
              </ButtonLink>
            </span>
            <span data-hero-cta>
              <ButtonLink href="/register" size="lg" variant="secondary">
                Buat akun gratis
              </ButtonLink>
            </span>
          </div>

          <p data-hero-copy className="mt-4 text-xs text-muted">
            Gratis · Python & JavaScript · progress tersimpan otomatis
          </p>
        </div>

        {/* Code window mockup */}
        <div data-hero-window className="relative">
          <div className="rounded-editor border border-border-primary bg-code-editor shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-pill bg-heart-coral/70" />
              <span className="h-2.5 w-2.5 rounded-pill bg-xp-gold/70" />
              <span className="h-2.5 w-2.5 rounded-pill bg-success/70" />
              <span className="ml-2 font-mono text-[11px] text-muted">
                lesson-01.py
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
              <code>
                <span className="text-[#6A9955]"># Selamat datang di GreatPath</span>
                {"\n"}
                <span className="text-[#C586C0]">nama</span>
                <span className="text-secondary"> = </span>
                <span className="text-[#CE9178]">&quot;Yuda&quot;</span>
                {"\n"}
                <span className="text-[#C586C0]">xp</span>
                <span className="text-secondary"> = </span>
                <span className="text-[#B5CEA8]">120</span>
                {"\n\n"}
                <span className="text-[#569CD6]">print</span>
                <span className="text-secondary">(</span>
                <span className="text-[#CE9178]">f&quot;Halo, </span>
                <span className="text-[#CE9178]">&#123;nama&#125;</span>
                <span className="text-[#CE9178]">! XP: &#123;xp&#125;&quot;</span>
                <span className="text-secondary">)</span>
                {"\n\n"}
                <span className="text-[#6A9955]"># Output</span>
                {"\n"}
                <span className="text-[#4EC9B0]">Halo, Yuda! XP: 120</span>
              </code>
            </pre>
            <div className="flex items-center justify-between border-t border-white/5 px-4 py-3">
              <span className="font-mono text-[11px] text-success">
                ✓ Semua test lolos
              </span>
              <span className="rounded-control bg-cta px-3 py-1 font-display text-[11px] font-bold text-white">
                Run
              </span>
            </div>
          </div>

          {/* Floating HUD chips */}
          <div
            data-hero-float
            className="absolute -top-4 -left-3 flex items-center gap-1.5 rounded-pill border border-streak-orange/30 bg-charcoal px-3 py-1.5 font-mono text-xs font-bold text-streak-orange shadow-lg sm:-left-6"
          >
            <ArtIcon category="gamification" name="streak-flame" size={16} />7 hari
          </div>
          <div
            data-hero-float
            className="absolute -right-2 -bottom-4 flex items-center gap-1.5 rounded-pill border border-xp-gold/30 bg-charcoal px-3 py-1.5 font-mono text-xs font-bold text-xp-gold shadow-lg sm:-right-5"
          >
            <ArtIcon category="gamification" name="xp-bolt" size={16} />
            +30 XP
          </div>
        </div>
      </div>
    </section>
  );
}
