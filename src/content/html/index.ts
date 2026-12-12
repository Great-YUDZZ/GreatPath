import type { LearningPath } from "@/lib/content/types";
import { htmlStage1 } from "./stage-01-basics";
import { htmlStage6 } from "./stage-06-mini-project";
import { htmlStage2 } from "./stage-02-text-lists";
import { htmlStage3 } from "./stage-03-semantics";
import { htmlStage4 } from "./stage-04-forms";
import { htmlStage5 } from "./stage-05-tables-media";

export const htmlPath: LearningPath = {
  id: "html",
  title: "HTML Fundamentals",
  tagline: "Kerangka setiap halaman web.",
  description:
    "Jalur HTML dari nol: struktur dokumen, teks, semantik, form, tabel, sampai mini project. Semua latihan langsung tampil di preview.",
  language: "html",
  accent: "gold",
  trackIcon: "track-frontend",
  stages: [
    htmlStage1,
    htmlStage2,
    htmlStage3,
    htmlStage4,
    htmlStage5,
    htmlStage6,
  ],
};
