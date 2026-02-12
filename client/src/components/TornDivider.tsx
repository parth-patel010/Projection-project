import React from "react";
import { cn } from "@/lib/utils";

/**
 * Rugged torn/paint edge divider. Uses layered SVG paths + subtle noise.
 */
export function TornDivider({
  className,
  foregroundClassName,
}: {
  className?: string;
  foregroundClassName?: string;
}) {
  return (
    <div
      className={cn("relative w-full overflow-hidden", className)}
      aria-hidden="true"
      data-testid="torn-divider"
    >
      {/* soft shadow under the tear */}
      <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/40 to-transparent dark:from-black/55 pointer-events-none" />
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="block w-full h-[92px] sm:h-[110px]"
      >
        <defs>
          <linearGradient id="tearFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(0,0,0,0.0)" />
            <stop offset="1" stopColor="rgba(0,0,0,0.0)" />
          </linearGradient>
        </defs>

        {/* back jagged layer */}
        <path
          d="M0,70 C80,115 150,20 240,70 C330,120 410,30 520,78 C640,130 720,18 840,74 C960,130 1045,28 1160,76 C1270,120 1340,40 1440,84 L1440,140 L0,140 Z"
          fill="rgba(0,0,0,0.55)"
        />
        {/* mid layer */}
        <path
          d="M0,85 C95,120 160,45 260,85 C360,125 450,42 560,92 C680,138 760,40 880,90 C1000,134 1090,42 1210,94 C1320,128 1385,62 1440,104 L1440,140 L0,140 Z"
          fill="rgba(0,0,0,0.38)"
        />
        {/* front torn edge */}
        <path
          d="M0,98 C110,128 170,72 280,100 C390,130 470,62 600,106 C730,150 820,66 940,102 C1060,134 1145,60 1270,112 C1360,150 1405,108 1440,122 L1440,140 L0,140 Z"
          className={cn("fill-background", foregroundClassName)}
        />
      </svg>

      {/* subtle gritty specks */}
      <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay">
        <div className="absolute inset-x-0 bottom-0 h-14 noise-overlay" />
      </div>
    </div>
  );
}
