/**
 * Definisi badge. Evaluasi dilakukan di server setelah sebuah lesson
 * diselesaikan, berdasarkan statistik progress user.
 */

export interface BadgeStats {
  completedLessons: number;
  completedStages: number;
  streak: number;
  completedPathIds: string[];
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  /** Nama file SVG di public/icons/badges tanpa ekstensi. */
  icon: string;
  earned: (stats: BadgeStats) => boolean;
}

export const BADGES: BadgeDefinition[] = [
  {
    id: "first-code",
    name: "First Code",
    description: "Selesaikan lesson pertamamu.",
    icon: "badge-first-code",
    earned: (s) => s.completedLessons >= 1,
  },
  {
    id: "bug-hunter",
    name: "Bug Hunter",
    description: "Selesaikan 10 lesson.",
    icon: "badge-bug-hunter",
    earned: (s) => s.completedLessons >= 10,
  },
  {
    id: "daily-streak",
    name: "7 Day Streak",
    description: "Belajar 7 hari berturut-turut.",
    icon: "badge-daily-streak",
    earned: (s) => s.streak >= 7,
  },
  {
    id: "ship-project",
    name: "Project Shipper",
    description: "Selesaikan satu stage penuh.",
    icon: "badge-ship-project",
    earned: (s) => s.completedStages >= 1,
  },
  {
    id: "algo-master",
    name: "Algo Master",
    description: "Selesaikan 3 stage penuh.",
    icon: "badge-algo-master",
    earned: (s) => s.completedStages >= 3,
  },
  {
    id: "path-graduate",
    name: "Path Graduate",
    description: "Tamatkan satu learning path.",
    icon: "badge-path-graduate",
    earned: (s) => s.completedPathIds.length >= 1,
  },
];

export function getBadge(id: string): BadgeDefinition | undefined {
  return BADGES.find((b) => b.id === id);
}
