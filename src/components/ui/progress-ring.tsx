import { cn } from "@/lib/utils";

interface ProgressRingProps {
  value: number;
  total: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
}

/** Cincin progress SVG, dipakai di kartu path dan dashboard. */
export function ProgressRing({
  value,
  total,
  size = 64,
  strokeWidth = 6,
  className,
  label,
}: ProgressRingProps) {
  const safeTotal = Math.max(total, 1);
  const ratio = Math.min(Math.max(value / safeTotal, 0), 1);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.round(ratio * 100);

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ?? `Progress ${percent} persen`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-progress-track)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-cyan-bright)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <span className="absolute font-mono text-[11px] font-bold text-text-primary">
        {percent}%
      </span>
    </div>
  );
}
