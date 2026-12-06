import { useId } from "react";

type GlanzLogoProps = {
  className?: string;
  title?: string;
};

/**
 * Horizontal GLANZ lockup: G monogram with a tapering swash, wordmark beside it.
 * The wordmark inherits `currentColor`, the monogram and swash use the gold
 * gradient, so the same mark reads correctly on light and dark backgrounds.
 */
export function GlanzLogo({ className, title = "Coiffeur GLANZ St. Moritz" }: GlanzLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gold = `glanz-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 300 96"
      role="img"
      aria-label={title}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="300" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--logo-gold, #E7CD96)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--logo-gold-deep, #A9823F)" }} />
          <stop offset="1" style={{ stopColor: "var(--logo-gold, #D9BC82)" }} />
        </linearGradient>
      </defs>

      {/* G monogram */}
      <path
        d="M56.62 22.72 A27 27 0 1 0 66.74 47.76 L52 47.76"
        stroke={`url(#${gold})`}
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      {/* tapering swash under the wordmark */}
      <path d="M16 58 C80 84 180 88 296 74 C180 82 80 76 18 64 Z" fill={`url(#${gold})`} />

      {/* wordmark */}
      <text
        x="86"
        y="28"
        textLength="196"
        lengthAdjust="spacing"
        fontFamily="var(--font-sans)"
        fontSize="13"
        fontWeight="600"
        fill="currentColor"
        style={{ fontFamily: "var(--font-sans)", opacity: 0.82 }}
      >
        COIFFEUR
      </text>
      <text
        x="86"
        y="68"
        textLength="196"
        lengthAdjust="spacing"
        fontFamily="var(--font-display)"
        fontSize="46"
        fontWeight="500"
        fill="currentColor"
        style={{ fontFamily: "var(--font-display)" }}
      >
        GLANZ
      </text>
    </svg>
  );
}
