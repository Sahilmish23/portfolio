import type { CaseVisualKind } from "@/data/portfolio";

interface CaseVisualProps {
  kind: CaseVisualKind;
  className?: string;
}

export function CaseVisual({ kind, className = "" }: CaseVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={`blueprint-grid relative overflow-hidden border border-[#222E3E] bg-[#090E15] ${className}`}
    >
      <div className="halftone-dark pointer-events-none absolute inset-0 opacity-60" />
      {kind === "meshlink" && <MeshLinkSchematic />}
      {kind === "lyfelens" && <LyfeLensSchematic />}
      {kind === "gait" && <GaitSchematic />}
      {kind === "batman" && <BatmanSchematic />}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#090E15] to-transparent" />
    </div>
  );
}

function MeshLinkSchematic() {
  return (
    <svg
      viewBox="0 0 400 160"
      className="relative z-10 h-full w-full"
      fill="none"
    >
      <line x1="108" y1="48" x2="200" y2="80" stroke="#78BCE8" strokeOpacity="0.6" strokeDasharray="3 3" />
      <line x1="108" y1="116" x2="200" y2="80" stroke="#78BCE8" strokeOpacity="0.6" strokeDasharray="3 3" />
      <line x1="68" y1="82" x2="108" y2="48" stroke="#AAB3C0" strokeOpacity="0.45" />
      <line x1="68" y1="82" x2="108" y2="116" stroke="#AAB3C0" strokeOpacity="0.45" />
      <line x1="200" y1="80" x2="306" y2="80" stroke="#C6A866" strokeOpacity="0.8" />
      <circle cx="68" cy="82" r="6" fill="#0D121A" stroke="#AAB3C0" strokeWidth="1.2" />
      <circle cx="108" cy="48" r="7" fill="#0D121A" stroke="#78BCE8" strokeWidth="1.3" />
      <circle cx="108" cy="116" r="7" fill="#0D121A" stroke="#78BCE8" strokeWidth="1.3" />
      <rect
        x="174"
        y="54"
        width="52"
        height="52"
        fill="#111A24"
        stroke="#C6A866"
        strokeWidth="1.4"
      />
      <circle cx="200" cy="80" r="10" stroke="#78BCE8" strokeWidth="1.2" />
      <rect
        x="290"
        y="48"
        width="68"
        height="64"
        fill="#0D121A"
        stroke="#36465B"
        strokeWidth="1.2"
      />
      <line x1="302" y1="68" x2="346" y2="68" stroke="#C6A866" strokeOpacity="0.8" />
      <line x1="302" y1="80" x2="346" y2="80" stroke="#78BCE8" strokeOpacity="0.65" />
      <line x1="302" y1="92" x2="334" y2="92" stroke="#AAB3C0" strokeOpacity="0.55" />
      <text
        x="48"
        y="28"
        fill="#AAB3C0"
        fontSize="8.5"
        fontFamily="monospace"
        letterSpacing="1.6"
      >
        HYBRID NODES // SPRING + POSTGRES
      </text>
    </svg>
  );
}

function LyfeLensSchematic() {
  return (
    <svg
      viewBox="0 0 400 160"
      className="relative z-10 h-full w-full"
      fill="none"
    >
      <path
        d="M36 46 H128 L164 80 H248"
        stroke="#78BCE8"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <path
        d="M36 114 H128 L164 80"
        stroke="#C6A866"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <circle cx="80" cy="36" r="4" stroke="#78BCE8" strokeWidth="1.2" />
      <line x1="80" y1="40" x2="80" y2="66" stroke="#78BCE8" strokeWidth="1.2" />
      <line x1="62" y1="50" x2="98" y2="50" stroke="#78BCE8" strokeWidth="1.2" />
      <line x1="80" y1="66" x2="67" y2="88" stroke="#78BCE8" strokeWidth="1.2" />
      <line x1="80" y1="66" x2="93" y2="88" stroke="#78BCE8" strokeWidth="1.2" />
      <rect
        x="248"
        y="40"
        width="108"
        height="80"
        stroke="#C6A866"
        strokeOpacity="0.55"
        strokeDasharray="4 4"
      />
      <circle cx="302" cy="80" r="22" stroke="#78BCE8" strokeWidth="1.2" strokeOpacity="0.75" />
      <circle cx="302" cy="80" r="9" stroke="#C6A866" strokeWidth="1.3" />
      <path
        d="M44 132 H74 L82 119 L90 142 L98 127 L105 132 H134"
        stroke="#C6A866"
        strokeWidth="1.4"
        strokeOpacity="0.9"
      />
      <text
        x="248"
        y="30"
        fill="#AAB3C0"
        fontSize="8.5"
        fontFamily="monospace"
        letterSpacing="1.6"
      >
        DUAL-PATH POSE + VISION
      </text>
    </svg>
  );
}

function GaitSchematic() {
  return (
    <svg
      viewBox="0 0 400 160"
      className="relative z-10 h-full w-full"
      fill="none"
    >
      <rect
        x="52"
        y="32"
        width="84"
        height="98"
        stroke="#78BCE8"
        strokeOpacity="0.55"
        strokeDasharray="5 3"
      />
      <path d="M52 44 V32 H64" stroke="#C6A866" strokeWidth="1.5" />
      <path d="M124 32 H136 V44" stroke="#C6A866" strokeWidth="1.5" />
      <path d="M52 118 V130 H64" stroke="#C6A866" strokeWidth="1.5" />
      <path d="M124 130 H136 V118" stroke="#C6A866" strokeWidth="1.5" />
      <circle cx="94" cy="50" r="5" stroke="#78BCE8" strokeWidth="1.2" />
      <line x1="94" y1="55" x2="94" y2="88" stroke="#78BCE8" strokeWidth="1.2" />
      <line x1="94" y1="66" x2="78" y2="82" stroke="#AAB3C0" strokeWidth="1.2" />
      <line x1="94" y1="66" x2="112" y2="79" stroke="#AAB3C0" strokeWidth="1.2" />
      <line x1="94" y1="88" x2="80" y2="118" stroke="#C6A866" strokeWidth="1.4" />
      <line x1="94" y1="88" x2="110" y2="116" stroke="#78BCE8" strokeWidth="1.4" />
      <path d="M170 80 H214" stroke="#475569" strokeWidth="1.2" />
      {[0, 1, 2, 3].map((step) => (
        <g key={step} transform={`translate(${218 + step * 34}, 48)`}>
          <rect
            width="24"
            height="64"
            fill="#111A24"
            stroke={step === 2 ? "#C6A866" : "#334155"}
            strokeWidth="1.1"
          />
          <line
            x1="5"
            y1={50 - step * 8}
            x2="19"
            y2={36 - step * 4}
            stroke="#78BCE8"
            strokeWidth="1.2"
          />
        </g>
      ))}
      <text
        x="218"
        y="32"
        fill="#AAB3C0"
        fontSize="8.5"
        fontFamily="monospace"
        letterSpacing="1.6"
      >
        YOLO // DEEPSORT // CNN-LSTM
      </text>
    </svg>
  );
}

function BatmanSchematic() {
  return (
    <svg
      viewBox="0 0 400 160"
      className="relative z-10 h-full w-full"
      fill="none"
    >
      <ellipse cx="200" cy="84" rx="128" ry="46" stroke="#222E3E" strokeWidth="1.2" />
      <ellipse
        cx="200"
        cy="84"
        rx="86"
        ry="31"
        stroke="#78BCE8"
        strokeOpacity="0.4"
        strokeDasharray="4 4"
      />
      <ellipse cx="200" cy="84" rx="42" ry="15" stroke="#C6A866" strokeOpacity="0.65" />
      <line x1="112" y1="60" x2="200" y2="84" stroke="#78BCE8" strokeOpacity="0.7" />
      <line x1="200" y1="84" x2="288" y2="58" stroke="#C6A866" strokeOpacity="0.75" />
      <line x1="200" y1="84" x2="274" y2="114" stroke="#78BCE8" strokeOpacity="0.6" />
      <line x1="128" y1="112" x2="200" y2="84" stroke="#AAB3C0" strokeOpacity="0.5" />
      <circle cx="112" cy="60" r="5" fill="#0D121A" stroke="#78BCE8" strokeWidth="1.3" />
      <circle cx="288" cy="58" r="5" fill="#0D121A" stroke="#C6A866" strokeWidth="1.3" />
      <circle cx="274" cy="114" r="5" fill="#0D121A" stroke="#78BCE8" strokeWidth="1.3" />
      <circle cx="128" cy="112" r="5" fill="#0D121A" stroke="#AAB3C0" strokeWidth="1.3" />
      <polygon
        points="200,72 211,84 200,96 189,84"
        fill="#111A24"
        stroke="#C6A866"
        strokeWidth="1.4"
      />
      <text
        x="48"
        y="28"
        fill="#AAB3C0"
        fontSize="8.5"
        fontFamily="monospace"
        letterSpacing="1.6"
      >
        NEO4J + GEOSERVER + KEYCLOAK
      </text>
    </svg>
  );
}
