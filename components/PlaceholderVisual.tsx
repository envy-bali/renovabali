interface PlaceholderVisualProps {
  variant?: "hero" | "villa" | "hotel" | "structural" | "commercial" | "refurb";
  label?: string;
  className?: string;
}

export function PlaceholderVisual({
  variant = "hero",
  label,
  className = "",
}: PlaceholderVisualProps) {
  const palettes: Record<
    NonNullable<PlaceholderVisualProps["variant"]>,
    { skyTop: string; skyBottom: string; concrete: string; wood: string }
  > = {
    hero: { skyTop: "#C8D7E6", skyBottom: "#E6ECF2", concrete: "#3A3F45", wood: "#9C6B43" },
    villa: { skyTop: "#CFDCE8", skyBottom: "#EAF0F5", concrete: "#42474D", wood: "#A6754B" },
    hotel: { skyTop: "#C4D3E1", skyBottom: "#E3EAF0", concrete: "#2F343A", wood: "#8E603B" },
    structural: { skyTop: "#CBD8E4", skyBottom: "#E8EEF3", concrete: "#383D42", wood: "#966742" },
    commercial: { skyTop: "#C7D5E3", skyBottom: "#E4EBF1", concrete: "#33383E", wood: "#9A6C46" },
    refurb: { skyTop: "#CEDBE7", skyBottom: "#EBF1F6", concrete: "#3E4349", wood: "#A17047" },
  };

  const { skyTop, skyBottom, concrete, wood } = palettes[variant];

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(180deg, ${skyTop} 0%, ${skyBottom} 100%)`,
      }}
    >
      {/* Modern concrete & timber villa silhouette */}
      <svg
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Soft clouds */}
        <circle cx="140" cy="90" r="70" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="210" cy="110" r="90" fill="#FFFFFF" fillOpacity="0.35" />
        <circle cx="480" cy="80" r="65" fill="#FFFFFF" fillOpacity="0.3" />

        {/* Architectural concrete volume */}
        <rect x="260" y="95" width="270" height="240" fill={concrete} />
        <rect x="285" y="120" width="220" height="190" fill={wood} fillOpacity="0.85" />
        {/* Glass facade */}
        <rect x="305" y="135" width="180" height="175" fill="#1F2933" fillOpacity="0.75" />
        <line x1="395" y1="135" x2="395" y2="310" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2" />
        {/* Cantilever roof slab */}
        <polygon points="220,95 555,70 555,95 220,115" fill="#23272C" />
        {/* Ground / pool deck */}
        <rect x="0" y="335" width="600" height="65" fill="#D5DBE0" />
        <rect x="240" y="345" width="260" height="28" fill="#8FA8BC" fillOpacity="0.6" />
      </svg>

      {label && (
        <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full text-[11px] font-medium text-neutral-700">
          {label}
        </div>
      )}
    </div>
  );
}
