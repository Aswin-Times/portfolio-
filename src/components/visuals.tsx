import Image from "next/image";
import type { Project } from "@/content/projects";

export function HeroBlueprint() {
  const rings = [37, 64, 94, 123, 151, 177];
  return (
    <figure className="hero-blueprint">
      <svg viewBox="0 0 520 525" role="img" aria-labelledby="blueprint-title blueprint-desc">
        <title id="blueprint-title">From problem to evidence</title>
        <desc id="blueprint-desc">An editorial circuit diagram linking a problem, a system and evidence.</desc>
        <defs>
          <pattern id="hero-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#f5e7d5" strokeOpacity=".085" /></pattern>
          <radialGradient id="hero-warmth"><stop stopColor="#593126" /><stop offset="1" stopColor="#25241f" /></radialGradient>
        </defs>
        <path fill="#24231f" d="M0 0h520v525H0z" />
        <path fill="url(#hero-warmth)" d="M0 0h520v525H0z" />
        <path fill="url(#hero-grid)" d="M0 0h520v525H0z" />
        <g fill="none" stroke="#bcad9a" strokeOpacity=".35">
          <path d="M28 48V28h20m424 0h20v20M28 477v20h20m424 0h20v-20" />
          <path d="M28 70h464M28 453h464M260 80v362M72 262h376" strokeDasharray="4 6" />
          <path d="M104 106 416 418m0-312L104 418" strokeDasharray="3 7" />
          {rings.map(radius => <circle key={radius} cx="260" cy="262" r={radius} />)}
          <ellipse cx="260" cy="262" rx="177" ry="91" transform="rotate(-30 260 262)" />
          <ellipse cx="260" cy="262" rx="177" ry="91" transform="rotate(30 260 262)" />
          <ellipse cx="260" cy="262" rx="93" ry="177" />
        </g>
        <g fill="none" stroke="#f47c58" strokeWidth="1.5">
          <path d="M45 151h79l68 67h46m44 66h44l71 72h78M77 327h53l65-65m131 0 59-59h57" />
          <path d="M137 262a123 123 0 0 1 123-123m123 123a123 123 0 0 1-123 123" strokeWidth="2" />
          <path d="m260 227 35 35-35 35-35-35 35-35Z" fill="#33251e" />
          <path d="m260 242 20 20-20 20-20-20 20-20Z" />
          <path d="M247 262h26m-13-13v26" strokeWidth="1" />
        </g>
        <g fill="#f47c58">
          <circle cx="124" cy="151" r="3.8"/><circle cx="397" cy="356" r="3.8"/><circle cx="130" cy="327" r="3.8"/><circle cx="385" cy="203" r="3.8"/>
          <circle cx="260" cy="139" r="4"/><circle cx="260" cy="385" r="4"/>
          <rect x="40" y="146" width="10" height="10"/><rect x="470" y="351" width="10" height="10"/>
        </g>
        <g fill="#e8d9c9" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1">
          <text x="42" y="54">PROBLEM → SYSTEM → EVIDENCE</text>
          <text x="42" y="138" fill="#ff9a7d">INPUT</text>
          <text x="479" y="380" textAnchor="end" fill="#ff9a7d">OUTPUT</text>
          <text x="42" y="480">ASWIN R / ENGINEERING PORTFOLIO</text>
        </g>
      </svg>
    </figure>
  );
}

type VisualNode = { x: number; y: number; label: string };
type Visual = { background: string; accent: string; outline: string; lines: string[]; points: VisualNode[]; label: string };

const technicalVisuals: Record<Exclude<Project["visual"], "screen">, Visual> = {
  aegis: {
    background: "#212823", accent: "#c3e0a5", outline: "#59836e", label: "Policy decision paths",
    lines: ["M 85 132 H 214 L 278 180", "M 85 228 H 214 L 278 180", "M 278 180 H 380 L 435 113 H 550", "M 278 180 H 550", "M 278 180 H 380 L 435 247 H 550"],
    points: [{ x: 84, y: 132, label: "AGENT REQUEST" }, { x: 84, y: 228, label: "ASSET POLICY" }, { x: 278, y: 180, label: "EVALUATE" }, { x: 550, y: 113, label: "ALLOW" }, { x: 550, y: 180, label: "REVIEW" }, { x: 550, y: 247, label: "DENY" }],
  },
  redfirst: {
    background: "#301f1c", accent: "#ff9a79", outline: "#975749", label: "From report to evidence",
    lines: ["M 82 230 H 166 V 184 H 258 V 134 H 378 V 174 H 489 V 115 H 550", "M 82 230 V 270 H 550 V 115"],
    points: [{ x: 82, y: 230, label: "REPORT" }, { x: 166, y: 184, label: "ANALYZE" }, { x: 258, y: 134, label: "TEST" }, { x: 378, y: 174, label: "COLLECT" }, { x: 489, y: 115, label: "VERIFY" }],
  },
  mentor: {
    background: "#24263a", accent: "#c7bff4", outline: "#7772a0", label: "Review finding pipeline",
    lines: ["M 78 180 H 212 L 274 120 H 382 L 438 180 H 547", "M 212 180 L 274 240 H 382 L 438 180", "M 212 180 H 438"],
    points: [{ x: 78, y: 180, label: "DIFF" }, { x: 274, y: 120, label: "STATIC" }, { x: 274, y: 240, label: "MODEL" }, { x: 438, y: 180, label: "RANK" }, { x: 547, y: 180, label: "REVIEW" }],
  },
  orchestrate: {
    background: "#302923", accent: "#f1c886", outline: "#8b7351", label: "Challenge phase gates",
    lines: ["M 78 205 H 546", "M 313 205 V 126 H 478 V 205", "M 405 205 V 260 H 220 V 205"],
    points: [{ x: 78, y: 205, label: "KICKOFF" }, { x: 220, y: 205, label: "BUILD" }, { x: 405, y: 205, label: "TEST" }, { x: 478, y: 126, label: "INTERVIEW" }, { x: 546, y: 205, label: "PACKAGE" }],
  },
  rail: {
    background: "#1f2c30", accent: "#a9d9dc", outline: "#5a878b", label: "Illustrative operations flow",
    lines: ["M 82 238 H 165 L 239 158 H 376 L 443 105 H 549", "M 239 158 L 326 241 H 549", "M 376 158 L 455 203 H 549"],
    points: [{ x: 82, y: 238, label: "TELEMETRY" }, { x: 239, y: 158, label: "DETECT" }, { x: 376, y: 158, label: "REASON" }, { x: 549, y: 105, label: "ADVISE" }, { x: 549, y: 241, label: "REPORT" }],
  },
};

export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.visual === "screen" && project.screenshots?.length) {
    return (
      <figure className="project-visual screen-visual">
        <div className="screen-phones">
          {project.screenshots.slice(0, 2).map(item => <Image key={item.path} src={item.path} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 600px) 120px, 210px" priority={priority} />)}
        </div>
        <figcaption>On-device captures · ScreenSaathi</figcaption>
      </figure>
    );
  }

  const visual = technicalVisuals[project.visual === "screen" ? "mentor" : project.visual];
  const grid = "grid-" + project.slug;
  return (
    <figure className="project-visual technical-visual" style={{ background: visual.background }}>
      <svg viewBox="0 0 640 328" role="img" aria-labelledby={grid + "-title"}>
        <title id={grid + "-title"}>{visual.label}</title>
        <defs><pattern id={grid} width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke={visual.outline} strokeOpacity=".28" /></pattern></defs>
        <rect width="640" height="328" fill={visual.background} />
        <rect width="640" height="328" fill={"url(#" + grid + ")"} />
        <path d="M27 59V27h28m530 0h28v32M27 270v31h28m530 0h28v-31" fill="none" stroke={visual.outline} />
        <path d="M28 67h584M28 284h584" fill="none" stroke={visual.outline} strokeOpacity=".6" />
        <g fill="none" stroke={visual.accent} strokeWidth="1.5">
          {visual.lines.map((line, index) => <path key={line} d={line} opacity={index === 0 ? 1 : .67} />)}
        </g>
        {visual.points.map(point => (
          <g key={point.label}>
            <circle cx={point.x} cy={point.y} r="10" fill={visual.background} stroke={visual.accent} strokeOpacity=".6" />
            <circle cx={point.x} cy={point.y} r="3.5" fill={visual.accent} />
            <text x={point.x} y={point.y - 17} textAnchor="middle" fill={visual.accent} fontSize="11" fontFamily="IBM Plex Mono, monospace" letterSpacing=".8">{point.label}</text>
          </g>
        ))}
        <g fill={visual.accent} fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1">
          <text x="43" y="50">{visual.label.toUpperCase()}</text>
          <text x="598" y="50" textAnchor="end">FIG. {String(project.order).padStart(2, "0")}</text>
        </g>
      </svg>
      <figcaption>{project.visual === "rail" ? "Illustrative route diagram" : "Architecture illustration"}</figcaption>
    </figure>
  );
}
