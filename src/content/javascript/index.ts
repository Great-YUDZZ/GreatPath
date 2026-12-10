import type { LearningPath } from "@/lib/content/types";
import { javascriptStage1 } from "./stage-01-basics";
import { javascriptStage2 } from "./stage-02-logic";
import { javascriptStage3 } from "./stage-03-functions";
import { javascriptStage4 } from "./stage-04-arrays";
import { javascriptStage5 } from "./stage-05-async";
import { javascriptStage6 } from "./stage-06-mini-project";

export const javascriptPath: LearningPath = {
  id: "javascript",
  title: "JavaScript Fundamentals",
  tagline: "Bahasa web, dari dasar sampai async.",
  description:
    "Jalur JavaScript lengkap untuk pemula: dasar bahasa, logika, fungsi dan object, array, async, lalu project mini. Cocok sebagai fondasi web development.",
  language: "javascript",
  accent: "gold",
  trackIcon: "track-frontend",
  stages: [
    javascriptStage1,
    javascriptStage2,
    javascriptStage3,
    javascriptStage4,
    javascriptStage5,
    javascriptStage6,
  ],
};
