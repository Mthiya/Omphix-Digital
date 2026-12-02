import { useId } from "react";

type IconProps = { className?: string };

function useGradientId(prefix: string) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
}

export function ManagedServicesIcon({ className }: IconProps) {
  const gradientId = useGradientId("managed");

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6E2BFF" />
          <stop offset="1" stopColor="#00B8FF" />
        </linearGradient>
      </defs>
      <g className="animate-orbit" style={{ transformOrigin: "32px 32px" }}>
        <circle
          cx="32"
          cy="32"
          r="25"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.4"
          strokeDasharray="3 8"
          strokeLinecap="round"
        />
        <circle cx="32" cy="7" r="2.6" fill="#00B8FF" />
      </g>
      <circle cx="32" cy="32" r="17" fill="none" stroke="#5B1BFF" strokeOpacity="0.22" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="10" fill="none" stroke="#00B8FF" strokeWidth="1.8" className="animate-pulse-soft" />
      <circle cx="32" cy="32" r="3.4" fill="#5B1BFF" />
      <path d="M32 13v4M32 47v4M13 32h4M47 32h4" stroke="#0A1438" strokeOpacity="0.25" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CloudServicesIcon({ className }: IconProps) {
  const gradientId = useGradientId("cloud");

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="12" y1="16" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6E2BFF" />
          <stop offset="1" stopColor="#00B8FF" />
        </linearGradient>
      </defs>
      <g className="animate-float-slow" style={{ animationDelay: "0s" }}>
        <path
          d="M12 24L32 35L52 24"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="animate-float-slow" style={{ animationDelay: "0.9s" }}>
        <path
          d="M12 32L32 43L52 32"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.75"
        />
      </g>
      <g className="animate-float-slow" style={{ animationDelay: "1.8s" }}>
        <path
          d="M12 40L32 51L52 40"
          fill="none"
          stroke="#00B8FF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.55"
        />
      </g>
      <circle cx="32" cy="16" r="3" fill="#00B8FF" className="animate-pulse-soft" />
      <path d="M32 19v4" stroke="#00B8FF" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

const AI_NODES = [
  { cx: 32, cy: 9, fill: "#00B8FF", delay: "0s" },
  { cx: 52, cy: 21, fill: "#6E2BFF", delay: "0.7s" },
  { cx: 52, cy: 43, fill: "#00B8FF", delay: "1.4s" },
  { cx: 32, cy: 55, fill: "#6E2BFF", delay: "2.1s" },
  { cx: 12, cy: 43, fill: "#00B8FF", delay: "2.8s" },
  { cx: 12, cy: 21, fill: "#6E2BFF", delay: "3.5s" },
];

export function AiDataIcon({ className }: IconProps) {
  const gradientId = useGradientId("ai");

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6E2BFF" />
          <stop offset="1" stopColor="#00B8FF" />
        </linearGradient>
      </defs>
      {AI_NODES.map(node => (
        <line
          key={`line-${node.cx}-${node.cy}`}
          x1="32"
          y1="32"
          x2={node.cx}
          y2={node.cy}
          stroke={`url(#${gradientId})`}
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
      ))}
      <polygon
        points="32,22 40.7,27 40.7,37 32,42 23.3,37 23.3,27"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="2.4" fill="#5B1BFF" />
      {AI_NODES.map(node => (
        <circle
          key={`node-${node.cx}-${node.cy}`}
          cx={node.cx}
          cy={node.cy}
          r="2.6"
          fill={node.fill}
          className="animate-pulse-soft"
          style={{ animationDelay: node.delay }}
        />
      ))}
    </svg>
  );
}
