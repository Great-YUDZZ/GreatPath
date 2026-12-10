import type { LearningPath } from "@/lib/content/types";
import { pythonStage1 } from "./stage-01-basics";
import { pythonStage2 } from "./stage-02-logic";
import { pythonStage3 } from "./stage-03-data-structures";
import { pythonStage4 } from "./stage-04-functions";
import { pythonStage5 } from "./stage-05-strings";
import { pythonStage6 } from "./stage-06-oop-errors";
import { pythonStage7 } from "./stage-07-algorithms";
import { pythonStage8 } from "./stage-08-mini-project";

export const pythonPath: LearningPath = {
  id: "python",
  title: "Python Fundamentals",
  tagline: "Dari print pertama sampai project mini.",
  description:
    "Jalur Python lengkap untuk pemula: dasar bahasa, logika, struktur data, fungsi, string, OOP, algoritma, lalu project mini. Semua latihan langsung dieksekusi di browser.",
  language: "python",
  accent: "cyan",
  trackIcon: "track-backend",
  stages: [
    pythonStage1,
    pythonStage2,
    pythonStage3,
    pythonStage4,
    pythonStage5,
    pythonStage6,
    pythonStage7,
    pythonStage8,
  ],
};
