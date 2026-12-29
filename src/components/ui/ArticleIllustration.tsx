import type { TopicSlug } from "@/data/articles";

interface ArticleIllustrationProps {
  topic: TopicSlug;
  variant?: "card" | "hero";
  badgeText?: string;
}

const palettes: Record<
  TopicSlug,
  { bg: string; wave: string; orb1: string; orb2: string; ink: string }
> = {
  "weight-belly-fat": {
    bg: "#F3D9C4",
    wave: "#E8C3A4",
    orb1: "#D9792B",
    orb2: "#1F4D3A",
    ink: "#9A4C10",
  },
  "home-strength": {
    bg: "#1F4D3A",
    wave: "#163828",
    orb1: "#2C6650",
    orb2: "#D9792B",
    ink: "#1F4D3A",
  },
  "food-diet": {
    bg: "#D6E6DC",
    wave: "#BFD7C8",
    orb1: "#1F4D3A",
    orb2: "#D9792B",
    ink: "#1F4D3A",
  },
  "pain-energy-health": {
    bg: "#DCE5E9",
    wave: "#C6D5DC",
    orb1: "#2C6650",
    orb2: "#D9792B",
    ink: "#244757",
  },
};

export function ArticleIllustration({
  topic,
  variant = "card",
  badgeText,
}: ArticleIllustrationProps) {
  const p = palettes[topic];
  const isHero = variant === "hero";

  return (
    <div
      className={`relative w-full overflow-hidden ${
        isHero ? "h-[240px] sm:h-[310px] rounded-[20px]" : "h-[164px]"
      }`}
      style={{ backgroundColor: p.bg }}
    >
      <svg
        viewBox="0 0 600 280"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="490" cy="68" r="110" fill={p.orb1} opacity={topic === "home-strength" ? "0.95" : "0.22"} />
        <circle cx="530" cy="230" r="76" fill={p.orb2} opacity={topic === "home-strength" ? "0.85" : "0.24"} />
        <circle cx="110" cy="86" r="46" fill="#FFFFFF" opacity={topic === "home-strength" ? "0.12" : "0.45"} />
        <path
          d="M0 225 Q150 175 300 212 T600 192 V280 H0Z"
          fill={p.wave}
          opacity="0.9"
        />

        {/* Minimal topic motif */}
        {topic === "home-strength" && (
          <g
            transform="translate(455 105)"
            stroke="#F7F6F2"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity="0.88"
          >
            <path d="M16 14v36M64 14v36M6 22v20M74 22v20M16 32h48" />
          </g>
        )}
        {topic === "food-diet" && (
          <g
            transform="translate(462 94)"
            stroke="#1F4D3A"
            strokeWidth="3.5"
            fill="none"
            opacity="0.55"
          >
            <circle cx="42" cy="42" r="34" />
            <path d="M42 8v68M42 42h34" />
          </g>
        )}
        {topic === "weight-belly-fat" && (
          <g
            transform="translate(464 98)"
            stroke="#9A4C10"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          >
            <path d="M12 52c14-18 28-22 44-10 12 9 20-8 26-22" />
            <circle cx="82" cy="20" r="6" fill="#D9792B" stroke="none" />
          </g>
        )}
        {topic === "pain-energy-health" && (
          <g
            transform="translate(462 96)"
            stroke="#1F4D3A"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.55"
          >
            <path d="M8 42h18l9-22 14 42 10-20h20" />
          </g>
        )}
      </svg>

      {badgeText && (
        <div className="relative z-10 flex h-full items-end p-5">
          <span className="inline-flex items-center rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-bold tracking-wide text-[#1F4D3A] shadow-xs">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );
}
