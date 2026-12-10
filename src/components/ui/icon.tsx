import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

/**
 * Ikon dari paket SVG PathForge.
 *
 * - Icon: ikon UI 24x24 yang mewarisi warna teks (currentColor) lewat CSS mask.
 * - ArtIcon: ikon bergaya duotone/warna (gamification, tracks, badges) yang
 *   ditampilkan apa adanya sebagai <img>.
 */

export type IconCategory = "ui" | "gamification" | "tracks" | "badges";

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

function maskStyle(name: string, size: number): CSSProperties {
  const url = `url(/icons/ui/${name}.svg)`;
  return {
    width: size,
    height: size,
    backgroundColor: "currentColor",
    maskImage: url,
    WebkitMaskImage: url,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  };
}

export function Icon({ name, size = 24, className }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0", className)}
      style={maskStyle(name, size)}
    />
  );
}

interface ArtIconProps extends IconProps {
  category: Exclude<IconCategory, "ui">;
  alt?: string;
}

export function ArtIcon({
  name,
  category,
  size = 24,
  className,
  alt = "",
}: ArtIconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/icons/${category}/${name}.svg`}
      alt={alt}
      width={size}
      height={size}
      className={cn("inline-block shrink-0", className)}
      draggable={false}
    />
  );
}

/** Glyph kecil inline untuk kebutuhan yang tidak ada di paket ikon. */
export function Chevron({ className, direction = "down" }: { className?: string; direction?: "down" | "up" | "right" | "left" }) {
  const rotate = {
    down: "",
    up: "rotate-180",
    right: "-rotate-90",
    left: "rotate-90",
  }[direction];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      className={cn("shrink-0 transition-transform duration-200", rotate, className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}
