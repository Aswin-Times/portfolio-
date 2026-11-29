export type DiagramNode = { label: string; description: string; state?: "unverified" | "planned" };
export type Project = {
  slug: string;
  name: string;
  sourceName?: string;
  repository: string;
  commit: string;
  order: number;
  featured: boolean;
  visual: "aegis" | "redfirst" | "mentor" | "orchestrate" | "screen" | "rail";
  category: string;
  status: string;
  summary: string;
  problem: string;
  audience: string;
  solution: string;
  contribution: string;
  collaborators?: string;
  stack: string[];
  architecture: DiagramNode[];
  architectureNote?: string;
  features: string[];
  decisions: { title: string; detail: string }[];
  evidence: string;
  limitations: string[];
  future: string;
  sources: { label: string; path: string }[];
  demo?: { label: string; url: string };
  release?: { label: string; url: string };
  screenshots?: { path: string; alt: string; caption: string; width: number; height: number }[];
  verified: string;
};

const verified = "2026-11-29";

const registry: Project[] = [
  {
    slug: "aegis", name: "AEGIS", repository: "https://github.com/Aswin-Times/AEGIS-",
    commit: "7203721e4c4bc29c1101de2f803e74e80bd13db9",
    order: 1, featured: true, visual: "aegis", category: "AI security / Agent governance",
    status: "Prototype · Phase 3 work merged",
    summary: "A policy gateway that checks AI agent actions before execution and records the evidence behind each decision.",
    problem: "An agent can propose an action with real consequences. The model’s confidence alone gives an operator no reliable authorization decision and little evidence to inspect later.",
    audience: "AI platform engineers and security teams experimenting with agent controls.",
    solution: "AEGIS places a deterministic policy gateway between an agent and its tools. Requests can be allowed, denied, or held for human approval. A hash-chained audit trail supports evidence-backed incident review.",
    contribution: "Aswin-Times owns the repository. Attributed commits cover the Phase 3 governance review and decision flow, versioned policies, and internal audit anchoring for reviews.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript", "Tailwind CSS"],
    architecture: [
      { label: "Agent request", description: "A registered agent submits a structured action to the gateway." },
      { label: "Action gateway", description: "Resolves the agent, asset and tool and passes the request to the policy evaluator." },
      { label: "Policy decision", description: "The deterministic engine returns allow, deny or a request for human approval." },
      { label: "Controlled execution", description: "Only eligible requests reach the registered synthetic tools." },
      { label: "Audit chain", description: "Links the decision and execution records into a verifiable chain." },
      { label: "Incident review", description: "Projects security events, correlates incidents and surfaces underlying evidence." },
    ],
    architectureNote: "The main branch also contains a governance workflow for risk assessments, policy versions and asset reviews. Optional model-generated investigation hypotheses sit outside the enforcement path.",
    features: ["Agent and asset registry", "Versioned runtime policies and human approval", "Hash-chain verification", "Security event projection and deterministic incident correlation", "Role and tenant controls", "Governance policies, risk assessment and review endpoints"],
    decisions: [
      { title: "Make enforcement repeatable", detail: "The gateway evaluates structured inputs against deterministic rules so authorization has a recorded, inspectable reason." },
      { title: "Keep hypotheses downstream", detail: "Investigation assistance can propose explanations after evidence is collected. The runtime decision path does not require model output." },
    ],
    evidence: "The source includes API contracts and tests for authorization, tenant isolation, audit integrity, policy decisions and governance approvals. The Phase 3 merge adds governance capabilities beyond the Phase 2 README status table.",
    limitations: ["Coverage is limited to actions routed through the gateway, and registered tools are synthetic.", "External audit anchoring, OIDC and login rate limiting remain documented gaps.", "Optional LLM hypotheses have yet to be validated against a real provider."],
    future: "Extend identity controls, independently anchor audit history and verify the optional investigation model with a real provider.",
    sources: [{ label: "Architecture", path: "docs/ARCHITECTURE.md" }, { label: "Security boundaries", path: "docs/SECURITY_BOUNDARIES.md" }, { label: "Governance routes", path: "backend/src/aegis/api/routes_governance.py" }, { label: "Governance approval tests", path: "backend/tests/security/test_governance_approvals.py" }], verified,
  },
  {
    slug: "redfirst", name: "REDFIRST", repository: "https://github.com/Aswin-Times/redfirst",
    commit: "8259afec60dbbe073725cdcd9958c754941791d2",
    order: 2, featured: true, visual: "redfirst", category: "Developer tools / Software testing",
    status: "Early development",
    summary: "A Python bug investigation tool that proposes a regression test and derives a verdict from execution evidence.",
    problem: "A bug report can describe a symptom without giving maintainers a repeatable test. A failing test alone may still tell them little about the reported behavior.",
    audience: "Python maintainers examining functional bugs in projects they control.",
    solution: "REDFIRST pairs a report with repository context, proposes a pytest test, and lets explicit verification rules classify the collected result. The web interface shows investigation progress and exports evidence.",
    contribution: "Aswin-Times owns the repository and is the attributed author of the 30 latest commit records reviewed, including the Windows setup, worker startup checks and frontend work.",
    stack: ["Python", "FastAPI", "Next.js", "SQLAlchemy", "SQLite", "pytest", "SSE"],
    architecture: [
      { label: "Report + code", description: "The investigation starts with a functional bug report and its Python project." },
      { label: "Repository analysis", description: "AST-based indexing and traceback context help identify relevant code." },
      { label: "Test proposal", description: "A model adapter proposes a pytest check for the behavior described." },
      { label: "Run + collect", description: "A validated test produces execution evidence. Local fixture execution is documented. The Docker path remains unverified.", state: "unverified" },
      { label: "Evidence verdict", description: "Deterministic rules classify the result as REPRODUCED, NOT_REPRODUCED, INCONCLUSIVE or EXECUTION_ERROR." },
      { label: "Investigation report", description: "The interface presents the verdict, evidence, progress and exports." },
    ],
    features: ["AST-based repository indexing", "Investigation state machine and worker leases", "Test validation and evidence classification", "Server-Sent Events for investigation progress", "Investigation history and report exports"],
    decisions: [
      { title: "AI proposes the test", detail: "Generation is a proposal stage. The investigator can inspect the generated test and the evidence it yielded." },
      { title: "Evidence determines the verdict", detail: "The system assigns different outcomes to a confirmed result, insufficient evidence and execution failure." },
    ],
    evidence: "The repository documents end-to-end checks with six fixture repositories, scripted model responses and local pytest. Source contains worker, verdict, SSE and sandbox test suites.",
    limitations: ["Real Docker execution, live Claude requests and PostgreSQL remain unverified in the repository documentation.", "The API has no authentication and is intended for localhost use.", "Repository-controlled execution evidence has documented trust limitations."],
    future: "Verify isolation against real Docker, measure live generation quality and strengthen the trust boundary around execution evidence.",
    sources: [{ label: "Status and limitations", path: "README.md" }, { label: "Worker orchestration", path: "backend/redfirst/worker/orchestrator.py" }, { label: "Verification rules", path: "backend/redfirst/verification/rules.py" }, { label: "Threat model", path: "docs/threat-model.md" }], verified,
  },
  {
    slug: "revolver", name: "PR Mentor", sourceName: "Revolver repository", repository: "https://github.com/Aswin-Times/Revolver-",
    commit: "14d9ec5689f5d155056fc09e8f473f59583da53d",
    order: 3, featured: false, visual: "mentor", category: "Code review / Education",
    status: "CLI and GitHub Action available",
    summary: "An educational PR reviewer that tells students what to change, why it matters, and where to learn more.",
    problem: "New developers can receive review comments that name a problem without explaining the engineering concept behind it.",
    audience: "Students working with pull requests and instructors reviewing recurring patterns.",
    solution: "PR Mentor combines static findings, test-gap heuristics and an optional Claude pass into structured educational feedback. A separate instructor dashboard imports CLI reports.",
    contribution: "Aswin-Times owns the Revolver repository. Attributed commits include the report dashboard, browser-side imports, and finding deduplication.",
    stack: ["TypeScript", "Node.js", "pnpm", "Zod", "Claude", "Vitest", "GitHub Actions"],
    architecture: [
      { label: "PR diff", description: "The CLI or GitHub Action supplies a diff and limited repository context." },
      { label: "Prepare", description: "Parses hunks and coordinates, filters unsuitable content and enforces size limits." },
      { label: "Static checks", description: "Runs available analyzers and checks for possible test gaps." },
      { label: "Optional model", description: "Claude can propose educational findings. Its output is validated against a schema." },
      { label: "Merge and rank", description: "Deduplicates findings and ranks severity before formatting feedback." },
      { label: "Feedback", description: "The CLI renders review reports and the Action can submit inline feedback." },
    ],
    architectureNote: "The instructor dashboard reads manually imported JSON. A separate GitHub App is planned.",
    features: ["Diff parsing and line-aware findings", "Optional Semgrep, Gitleaks, Ruff and ESLint checks", "Test-gap detection", "CLI Markdown and JSON reports", "GitHub Action summary and inline review", "Instructor dashboard with local browser storage"],
    decisions: [
      { title: "Keep the review engine portable", detail: "The review core is independent of GitHub. Thin adapters provide changes and format the result for each audience." },
      { title: "Give each finding a teaching purpose", detail: "The schema carries an explanation, improvement and learning context alongside severity and line information." },
    ],
    evidence: "The roadmap marks milestones 1–5 complete and documents an evaluation harness with 16 fixture PRs. Dashboard tests and review-pipeline tests are visible in source.",
    limitations: ["The GitHub App and per-repository App configuration are planned.", "Dashboard imports are manual and stay in the current browser.", "The Claude evaluation baseline is pending."],
    future: "Run the optional-model baseline, then evaluate the planned GitHub App separately from the existing Action.",
    sources: [{ label: "Product and roadmap", path: "README.md" }, { label: "Review pipeline", path: "packages/core/src/review/review.ts" }, { label: "Instructor dashboard", path: "apps/web" }, { label: "Evaluation harness", path: "evals" }], verified,
  },
  {
    slug: "hackerrank-orchestrate-skills", name: "HackerRank Orchestrate Skills", repository: "https://github.com/Aswin-Times/hackerrank-orchestrate-skills",
    commit: "36de255ef83bafeb81a352da59d4244eb41efcab",
    order: 4, featured: false, visual: "orchestrate", category: "Agent skills / Developer workflow",
    status: "Unofficial toolkit",
    summary: "Six Claude Code skills and ten Python scripts for managing a time-boxed build from brief to validated submission.",
    problem: "A 24-hour challenge makes it easy to lose context, misread the output contract or spend time fixing a result without checking regressions.",
    audience: "Developers preparing for HackerRank Orchestrate under the applicable event rules.",
    solution: "A coordinator routes work through phase-specific skills. Written artifacts preserve context, and standard-library scripts check requirements, outputs, regressions and package readiness.",
    contribution: "Aswin-Times owns the repository and is the attributed author of its 12 reviewed commits, including the skills, demo, workflow illustrations and CI.",
    stack: ["Claude Code", "Python", "Markdown", "YAML", "PowerShell", "Shell", "GitHub Actions"],
    architecture: [
      { label: "Orchestrate", description: "Loads the time budget, event rules and phase gates." },
      { label: "Kickoff", description: "Extracts the output contract and creates the required transcript and project notes." },
      { label: "Build", description: "Agrees a design, validates a thin slice and checks the complete output." },
      { label: "Test and fix", description: "Uses sample evaluations and compares output changes to catch regressions." },
      { label: "Interview prep", description: "Runs in parallel later in the timeline and records design and tuning choices." },
      { label: "Package", description: "Performs a clean-run check and validates delivery artifacts against the current rules." },
    ],
    architectureNote: "Interview preparation runs in parallel with the later build and verification work. This is an independent toolkit. The event rules govern what assistance and packaging are permitted.",
    features: ["Six specialized skills", "Ten Python standard-library scripts", "Output contract extraction and transcript checks", "Evaluation and regression comparison", "Interview prompts and submission checks", "Persistent design and evaluation notes"],
    decisions: [
      { title: "Make transitions testable", detail: "Phase gates define what evidence is needed before moving to the next stage." },
      { title: "Store decisions in files", detail: "Contracts, design notes and eval reports carry context across sessions." },
    ],
    evidence: "The repository documents terminal outputs from the fictional Refund Desk demo and includes a Python 3.10 and 3.12 CI matrix.",
    limitations: ["Independent and unofficial, with no HackerRank endorsement implied.", "The examples use a fictional task. Checks cannot guarantee scoring, eligibility, or compliance with a future edition."],
    future: "Update the guide and fixtures when published edition rules or output contracts change.",
    sources: [{ label: "Original workflow diagram", path: "assets/workflow.svg" }, { label: "Skills and terminal captures", path: "README.md" }, { label: "Bundled demo", path: "examples/demo/README.md" }, { label: "CI workflow", path: ".github/workflows/ci.yml" }], verified,
  },
  {
    slug: "screensaathi", name: "ScreenSaathi", repository: "https://github.com/Aswin-Times/ScreenSaathi",
    commit: "d04978d3ecc756f2fcee5ca39a2bee53a3152dc0",
    order: 5, featured: false, visual: "screen", category: "Accessibility / Android",
    status: "Open-source Android prototype",
    summary: "A voice-guided Android copilot that highlights the next on-screen action and waits for the user to take it.",
    problem: "Buried settings, ambiguous icons and changing layouts can make common smartphone tasks difficult to navigate.",
    audience: "Older adults and other users who want spoken guidance through unfamiliar Android interfaces.",
    solution: "The copilot combines a spoken request with live accessibility-tree information, resolves a likely interface target and overlays a visual cue. The user acts and the assistant observes the updated context.",
    contribution: "Aswin’s attributed commit adds Korean-language processing and conversation state and changes overlay, task-flow and test code. These changes are visible in the portfolio repository branch.",
    collaborators: "The repository history and MIT license credit Nitish R.G. The public site and upstream APK are under NITISH-R-G.",
    stack: ["Kotlin", "Android SDK", "Accessibility API", "Sarvam AI", "Android overlays"],
    architecture: [
      { label: "Voice request", description: "The user asks for help with a task in the current Android interface." },
      { label: "Speech and intent", description: "Speech recognition and the planner produce a structured intent." },
      { label: "Accessibility tree", description: "Reads the current visible UI as structured screen context." },
      { label: "Target resolution", description: "Ranks live interface elements using available labels and geometry." },
      { label: "Visual cue", description: "An overlay highlights the relevant element and can adapt to the keyboard." },
      { label: "User action", description: "The person taps or types. A screen change refreshes the context for the next step." },
    ],
    features: ["Spoken and visual guidance", "Accessibility-tree perception", "Ranked target selection", "Keyboard-aware overlays", "Screen-change detection", "Public demo in Tamil, Hindi and English"],
    decisions: [
      { title: "The AI guides", detail: "A live highlight and a spoken instruction make the next action discoverable." },
      { title: "The human remains in control", detail: "The session waits for the person to perform the indicated action before it proceeds." },
    ],
    evidence: "The repository includes authentic on-device captures, Kotlin tests and evaluation datasets. The upstream project site and v0.1.0 release were reachable during this review.",
    limitations: ["Guidance quality depends on the accessibility information exposed by each app.", "Provider-enabled builds send request audio and screen-derived text to Sarvam, as described in the data-handling documentation.", "Korean work in this branch is distinct from the upstream release."],
    future: "Evaluate target resolution across more real device and app states and validate the newer language flows on devices.",
    sources: [{ label: "Android architecture", path: "src/ScreenSaathi/docs/ARCHITECTURE.md" }, { label: "Data handling", path: "src/ScreenSaathi/docs/DATA_HANDLING.md" }, { label: "Evaluation notes", path: "docs/evals" }, { label: "MIT license", path: "LICENSE" }],
    demo: { label: "Upstream project site", url: "https://nitish-r-g.github.io/ScreenSaathi/" },
    release: { label: "Upstream Android release", url: "https://github.com/NITISH-R-G/ScreenSaathi/releases/tag/v0.1.0" },
    screenshots: [
      { path: "/media/screensaathi/voice.webp", alt: "Android map screen with ScreenSaathi’s voice interaction overlay open", caption: "Voice interaction", width: 440, height: 974 },
      { path: "/media/screensaathi/highlight.webp", alt: "ScreenSaathi highlighting an interface target on an Android phone", caption: "Target highlight", width: 440, height: 974 },
      { path: "/media/screensaathi/keyboard.webp", alt: "ScreenSaathi’s overlay above the Android keyboard", caption: "Keyboard-aware overlay", width: 440, height: 974 },
      { path: "/media/screensaathi/tamil.webp", alt: "ScreenSaathi showing a next-step instruction in Tamil", caption: "Tamil guidance", width: 440, height: 975 },
      { path: "/media/screensaathi/idle.webp", alt: "Compact ScreenSaathi overlay in its idle state", caption: "Idle state", width: 440, height: 974 },
    ], verified,
  },
  {
    slug: "railmind", name: "RailMind", repository: "https://github.com/Shreyam007/RailMind",
    commit: "d483fe0169b6a670f07cf60e1b55a9cc1292c986",
    order: 6, featured: false, visual: "rail", category: "Agentic AI / Operations",
    status: "Collaborative prototype",
    summary: "A team prototype that explores railway anomaly detection, suggested responses, and departmental coordination.",
    problem: "An anomaly may affect several teams at once. Operators need to see the incoming signal, the suggested response and who would follow up.",
    audience: "A concept for railway operations and maintenance teams, explored in a prototype setting.",
    solution: "A FastAPI backend and LangGraph workflow ingest telemetry, detect anomalies and generate advisory coordination outputs. A React dashboard presents incidents and updates.",
    contribution: "The README lists Aswin R as a team member. Attributed commits change train-data integration, the live-map UI and dashboard views and styling.",
    collaborators: "Nitish R G (team lead), Prithic P, Shreyam Pandey (repository owner), Padmanabhan SureshBabu, and Aswin R.",
    stack: ["Python", "FastAPI", "LangGraph", "Claude", "MongoDB", "React", "Vite", "WebSockets", "Leaflet", "Twilio"],
    architecture: [
      { label: "Telemetry input", description: "The prototype has mock and third-party train-data paths." },
      { label: "Ingest and detect", description: "Normalizes incoming data and checks for an anomaly." },
      { label: "Supervisor", description: "The LangGraph supervisor chooses the appropriate reasoning or routing step." },
      { label: "Reason and propose", description: "Generates incident context and advisory mitigation or rerouting output." },
      { label: "Coordinate", description: "Represents department tasks and notification paths." },
      { label: "Report and display", description: "Surfaces incidents and status in the dashboard and live update stream." },
    ],
    features: ["Telemetry and anomaly workflow", "Prototype incident reasoning and advisory rerouting", "Department task views and incident reporting", "Role dashboards, WebSocket updates and mapping", "Notification adapter"],
    decisions: [
      { title: "Represent stages explicitly", detail: "LangGraph nodes expose where the workflow ingests, detects, reasons and coordinates." },
      { title: "Show the operator context", detail: "The map and incident views connect proposed follow-up with the underlying operational picture." },
    ],
    evidence: "Source includes graph, incident API, detection, data adapter, Twilio and map tests. The reviewed commits associate Aswin with train-data and dashboard work.",
    limitations: ["The audit flags shared-state, verification and scalability risks.", "The code includes mock and fallback behavior. There is no verified operational railway integration, authorization, or safety certification.", "The README contains no confirmed live deployment."],
    future: "Separate simulation from operational data, introduce durable workflow state and require verifiable human review of advisory actions.",
    sources: [{ label: "Architecture and team", path: "README.md" }, { label: "LangGraph workflow", path: "backend/agents/graph.py" }, { label: "Repository audit", path: "RAILMIND_AUDIT.md" }, { label: "Train data and dashboard commit", path: "commit/f3d6919abc75" }], verified,
  },
];

export const projects = [...registry].sort((first, second) => first.order - second.order);

export const projectPath = (slug: string) => '/work/' + slug + '/';

export const projectSource = (project: Project, path: string) => {
  if (path.startsWith("commit/")) return project.repository + "/" + path;
  const file = path === "LICENSE" || /\.[a-z0-9]+$/i.test(path);
  return project.repository + "/" + (file ? "blob/" : "tree/") + project.commit + "/" + path;
};
