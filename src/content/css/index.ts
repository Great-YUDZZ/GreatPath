import type { LearningPath } from "@/lib/content/types";
import { cssStage1 } from "./stage-01-basics";
import { cssStage2 } from "./stage-02-box-model";
import { cssStage3 } from "./stage-03-text-color";
import { cssStage4 } from "./stage-04-layout";
import { cssStage5 } from "./stage-05-flexbox";
import { cssStage6 } from "./stage-06-grid-responsive";
import { cssStage7 } from "./stage-07-mini-project";

export const cssPath: LearningPath = {
  id: "css",
  title: "CSS Fundamentals",
  tagline: "Bikin halaman web terlihat bagus.",
  description:
    "Jalur CSS dari nol: selector, box model, tipografi, layout, flexbox, grid, responsive, sampai mini project. Setiap latihan langsung terlihat hasilnya di preview.",
  language: "css",
  accent: "cyan",
  trackIcon: "track-frontend",
  stages: [
    cssStage1,
    cssStage2,
    cssStage3,
    cssStage4,
    cssStage5,
    cssStage6,
    cssStage7,
  ],
};
