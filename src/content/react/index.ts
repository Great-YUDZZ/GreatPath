import type { LearningPath } from "@/lib/content/types";
import { reactStage1 } from "./stage-01-jsx";
import { reactStage2 } from "./stage-02-props";
import { reactStage3 } from "./stage-03-state";
import { reactStage4 } from "./stage-04-events";
import { reactStage5 } from "./stage-05-lists";
import { reactStage6 } from "./stage-06-mini-project";

export const reactPath: LearningPath = {
  id: "react",
  title: "React Fundamentals",
  tagline: "Bangun UI dari komponen.",
  description:
    "Jalur React dari nol: JSX, komponen, props, state, event, list, sampai mini project. Kode kamu benar-benar dirender di preview.",
  language: "jsx",
  accent: "cyan",
  trackIcon: "track-frontend",
  stages: [
    reactStage1,
    reactStage2,
    reactStage3,
    reactStage4,
    reactStage5,
    reactStage6,
  ],
};
