import type { Creature as CreatureModel, Family } from "@/lib/types";
import { FAMILY_META, mulberry32 } from "@/lib/creatures";

interface CreatureProps {
  creature: CreatureModel;
  size?: number;
  muted?: boolean;
}

export function Creature({ creature, size = 160, muted = false }: CreatureProps) {
  const meta = FAMILY_META[creature.family];
  const random = mulberry32(creature.seed);

  const eyeCount = 1 + Math.floor(random() * 3);
  const hasAntennae = random() > 0.45;
  const spotCount = Math.floor(random() * 7);
  const mouth = Math.floor(random() * 3);

  const fill = muted ? "rgba(15,18,16,0.16)" : meta.soft;
  const stroke = muted ? "rgba(15,18,16,0.28)" : meta.color;

  const eyePositions: [number, number][] =
    eyeCount === 1
      ? [[80, 94]]
      : eyeCount === 2
        ? [
            [68, 94],
            [92, 94],
          ]
        : [
            [66, 97],
            [80, 88],
            [94, 97],
          ];

  return (
    <svg
      viewBox="0 0 160 160"
      width={size}
      height={size}
      role="img"
      aria-label={`${meta.label}标本：${creature.name}`}
      className={muted ? undefined : "animate-breathe"}
      style={{ transformOrigin: "80px 100px" }}
    >
      <ellipse cx="80" cy="143" rx="44" ry="6" fill="rgba(15,18,16,0.07)" />
      {!muted && hasAntennae && creature.family !== "network" && (
        <g stroke={stroke} strokeWidth="1.3" strokeLinecap="round" fill="none">
          <path d="M70 70 C64 52 58 46 50 42" />
          <path d="M90 70 C96 52 102 46 110 42" />
          <circle cx="50" cy="42" r="2.4" fill={stroke} stroke="none" />
          <circle cx="110" cy="42" r="2.4" fill={stroke} stroke="none" />
        </g>
      )}
      <Body family={creature.family} fill={fill} stroke={stroke} muted={muted} />
      {!muted &&
        eyePositions.map(([cx, cy], index) => (
          <g key={`eye-${index}`}>
            <circle cx={cx} cy={cy} r="7.2" fill="#FBF6EA" stroke={stroke} strokeWidth="1.1" />
            <circle cx={cx + 0.8} cy={cy + 0.6} r="3.2" fill="#0F1210" />
          </g>
        ))}
      {!muted &&
        Array.from({ length: spotCount }).map((_, index) => {
          const sx = 80 + (random() * 46 - 23);
          const sy = 100 + (random() * 24 - 12);
          return (
            <circle
              key={`spot-${index}`}
              cx={sx}
              cy={sy}
              r="2.6"
              fill={stroke}
              opacity="0.55"
            />
          );
        })}
      {!muted && <Mouth type={mouth} y={114} stroke={stroke} />}
    </svg>
  );
}

function Body({
  family,
  fill,
  stroke,
  muted,
}: {
  family: Family;
  fill: string;
  stroke: string;
  muted: boolean;
}) {
  const line = muted ? 0 : 1.1;

  switch (family) {
    case "env":
      return (
        <g fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M44 104 C44 80 62 64 80 64 C98 64 116 80 116 104 C116 120 100 128 80 128 C60 128 44 120 44 104 Z" />
          <path
            d="M46 92 Q80 54 114 92"
            fill="none"
            strokeWidth={line}
            opacity={muted ? 0 : 0.7}
          />
          <path
            d="M54 88 Q80 62 106 88"
            fill="none"
            strokeWidth={line}
            opacity={muted ? 0 : 0.5}
          />
        </g>
      );
    case "null":
      return (
        <g fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M48 106 C48 84 62 70 80 70 C98 70 112 84 112 106 C112 122 98 130 80 130 C62 130 48 122 48 106 Z" />
          <circle cx="104" cy="66" r="15" />
          <path
            d="M96 66 a8 8 0 0 1 16 0"
            fill="none"
            strokeWidth={line}
            opacity={muted ? 0 : 0.65}
          />
        </g>
      );
    case "syntax":
      return (
        <g fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
          <polygon points="80,62 112,80 112,116 80,134 48,116 48,80" />
          <path
            d="M48 80 L38 68 M112 80 L122 68 M64 62 L60 50 M96 62 L100 50"
            strokeWidth={line}
            opacity={muted ? 0 : 0.7}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    case "async":
      return (
        <g
          fill={fill}
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M42 104 C42 76 59 62 80 62 C101 62 118 76 118 104 Z" />
          <path
            d="M52 104 C48 118 44 126 38 134 M68 104 C66 120 64 128 60 138 M92 104 C94 120 96 128 100 138 M108 104 C112 118 116 126 122 134"
            fill="none"
            strokeWidth={line}
            opacity="0.7"
          />
        </g>
      );
    case "network":
      return (
        <g fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinecap="round">
          <ellipse cx="80" cy="102" rx="26" ry="24" />
          <path
            d="M58 88 L36 76 M58 102 L32 102 M58 116 L36 128 M102 88 L124 76 M102 102 L128 102 M102 116 L124 128"
            fill="none"
            strokeWidth={line}
            opacity="0.75"
          />
          <path
            d="M58 88 C48 70 112 66 102 88"
            fill="none"
            strokeWidth={line}
            opacity={muted ? 0 : 0.35}
          />
        </g>
      );
    case "memory":
      return (
        <g fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
          <circle cx="80" cy="102" r="32" />
          <ellipse cx="60" cy="94" rx="17" ry="14" />
          <ellipse cx="101" cy="94" rx="17" ry="14" />
          <path
            d="M64 118 Q80 128 96 118"
            fill="none"
            strokeWidth={line}
            opacity={muted ? 0 : 0.5}
          />
        </g>
      );
    default:
      return <ellipse cx="80" cy="100" rx="32" ry="28" fill={fill} stroke={stroke} />;
  }
}

function Mouth({
  type,
  y,
  stroke,
}: {
  type: number;
  y: number;
  stroke: string;
}) {
  if (type === 0) {
    return (
      <path
        d={`M70 ${y} Q80 ${y + 6} 90 ${y}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    );
  }
  if (type === 1) {
    return (
      <path
        d={`M72 ${y} L80 ${y + 6} L88 ${y}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    );
  }
  return (
    <g stroke={stroke} strokeWidth="1.3" strokeLinecap="round">
      <path d={`M72 ${y} V${y + 5}`} />
      <path d={`M88 ${y} V${y + 5}`} />
      <path d={`M74 ${y} H86`} />
    </g>
  );
}
