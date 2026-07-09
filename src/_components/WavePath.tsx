"use client";

type WavePathProps = {
  variant?: "divider" | "backdrop";
  flip?: boolean;
};

/**
 * The site's signature element: a flowing sine-line rendered in the
 * bioluminescent accent, used to literalize "wave" (as in Wave Data
 * Transformation Language) as a piece of connective tissue between
 * sections rather than a decorative flourish.
 */
export default function WavePath({ variant = "divider", flip = false }: WavePathProps) {
  const height = variant === "backdrop" ? 220 : 64;
  const d =
    variant === "backdrop"
      ? "M0,110 C 120,40 240,180 360,110 C 480,40 600,180 720,110 C 840,40 960,180 1080,110 C 1200,40 1320,180 1440,110"
      : "M0,32 C 90,4 180,60 270,32 C 360,4 450,60 540,32 C 630,4 720,60 810,32 C 900,4 990,60 1080,32 C 1170,4 1260,60 1350,32 C 1400,18 1420,26 1440,32";

  return (
    <svg
      className="wave-path"
      viewBox={`0 0 1440 ${height}`}
      preserveAspectRatio="none"
      style={{
        width: "100%",
        height,
        display: "block",
        transform: flip ? "scaleY(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`waveGrad-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3d7dff" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#2fd3e8" stopOpacity="1" />
          <stop offset="100%" stopColor="#3d7dff" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={`url(#waveGrad-${variant})`}
        strokeWidth={variant === "backdrop" ? 1.5 : 2.5}
        strokeLinecap="round"
        opacity={variant === "backdrop" ? 0.35 : 0.9}
      />
    </svg>
  );
}
