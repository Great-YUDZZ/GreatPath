import type { LearningPath } from "@/lib/content/types";
import { pythonStage1 } from "./stage-01-basics";
import { pythonStage2 } from "./stage-02-logic";
import { pythonStage3 } from "./stage-03-data-structures";

export const pythonPath: LearningPath = {
  id: "python",
  title: "Python Fundamentals",
  tagline: "Dari print pertama sampai project mini.",
  description:
    "Jalur Python untuk pemula total: dasar bahasa, logika, struktur data, fungsi, OOP, algoritma, lalu project mini. Semua latihan langsung dieksekusi di browser.",
  language: "python",
  accent: "cyan",
  trackIcon: "track-backend",
  stages: [pythonStage1, pythonStage2, pythonStage3],
};
