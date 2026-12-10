import type { LearningPath } from "@/lib/content/types";
import { javascriptStage1 } from "./stage-01-basics";
import { javascriptStage2 } from "./stage-02-logic";
import { javascriptStage3 } from "./stage-03-functions";

export const javascriptPath: LearningPath = {
  id: "javascript",
  title: "JavaScript Fundamentals",
  tagline: "Bahasa web, dari dasar sampai async.",
  description:
    "Jalur JavaScript untuk pemula: dasar bahasa, logika, fungsi dan object, array, async, lalu project mini. Cocok sebagai fondasi web development.",
  language: "javascript",
  accent: "gold",
  trackIcon: "track-frontend",
  stages: [javascriptStage1, javascriptStage2, javascriptStage3],
};
