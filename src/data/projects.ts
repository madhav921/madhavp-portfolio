import type { Project, ProjectCategory } from "@/types";

/**
 * Projects and case studies.
 *
 * Rules followed here:
 *  - Every metric and claim comes from the resume (via the portfolio brief) or,
 *    for StmtForge and Nexus, from the public PyPI listing and repository.
 *  - Anything not yet supplied is a `{ placeholder: "..." }` value. Placeholders
 *    are visible in `npm run dev` and hidden in production builds.
 *  - Cover images are original illustrations, not product screenshots.
 *    Replace them with real screenshots in /public/images/projects/<slug>/.
 */
export const projectCategories: ProjectCategory[] = [
  "Agentic AI",
  "AI / ML",
  "Computer Vision",
  "Software Engineering",
  "Embedded / Robotics",
  "Research",
];

export const projects: Project[] = [
  {
    // Facts from the public repo: README, reports/iot23.md, reports/openrca2.md, docs/HOW_IT_WORKS.md.
    slug: "nexus",
    order: 1,
    featured: true,
    title: "Nexus",
    subtitle: "Network Event eXamination and Understanding System · open source",
    summary:
      "Reads network traffic records and explains what is wrong: which device is misbehaving, or which connection between two services is failing, with the evidence. Tested on real malware traffic and on 296 held-out service faults, with no LLM.",
    categories: ["Agentic AI", "Software Engineering"],
    context: "Personal project · open source",
    coverImage: "/images/projects/nexus/network.webp",
    coverAlt:
      "Screenshot of the Nexus network traffic page listing DNS tunnelling, brute-force and port-scan findings with the reason for each.",
    gallery: [
      {
        src: "/images/projects/nexus/cover.webp",
        alt: "Nexus operations terminal with a service watchlist, main metric chart and incident feed.",
        caption: "Service view: the likely origin is selected first, not the loudest symptom.",
        illustrative: false,
      },
      {
        src: "/images/projects/nexus/hypotheses.webp",
        alt: "Nexus hypotheses view listing competing root causes with supporting and contradicting evidence.",
        caption: "Competing hypotheses, each with evidence for and against.",
        illustrative: false,
      },
      {
        src: "/images/projects/nexus/evidence.webp",
        alt: "Nexus evidence explorer showing the records behind an investigation.",
        caption: "Evidence IDs point back to real log, metric, trace and change records.",
        illustrative: false,
      },
      {
        src: "/images/projects/nexus/remediation.webp",
        alt: "Nexus remediation view after an approved fix was verified.",
        caption: "A fix is only marked verified after the degraded signals recover.",
        illustrative: false,
      },
    ],
    technologies: [
      "Python",
      "Zeek",
      "Suricata",
      "OpenTelemetry",
      "LangGraph",
      "MCP",
      "FastAPI",
      "PostgreSQL + pgvector",
      "Celery / Redis",
      "React",
      "Docker",
    ],
    metrics: [
      { value: "0.97", label: "F1 on unseen malware traffic, was 0.72" },
      { value: "66.5%", label: "exact service fault, 296 held-out cases" },
      { value: "15", label: "typed, audited MCP tools" },
    ],
    highlights: [
      "Device traffic: rules over Zeek and Suricata events find port scans, calls to malware control servers, floods, DNS tunnelling, brute force and lateral movement.",
      "Service calls: comparing both ends of every call separates time lost on the network from time lost inside a service.",
      "Real malware traffic (IoT-23): F1 0.967 on six families it had not seen, up from 0.716. A simple connection-count rule ties it.",
      "Service faults (OpenRCA 2.0): exact service and fault type in 66.5% of held-out cases, against 14.5% for blaming the loudest service.",
      "LangGraph investigation: triage, parallel specialist agents, hypothesis validation, human approval and verification.",
      "15 role-checked, time-limited diagnostic tools, shared by the agents and external MCP clients.",
      "Every hypothesis cites supporting and contradicting evidence; evidence IDs invented by an LLM are dropped.",
      "Deterministic analysis runs first, so it works with no LLM at all.",
      "Checkpointed runs resume without collecting evidence again.",
    ],
    overview:
      "Nexus works on two levels of a network. For devices, it reads Zeek and Suricata records and flags the ones that scan, flood or keep calling an outside server. For services, it compares both ends of every call to find where time or replies are lost. It then ranks competing explanations, proposes allowlisted fixes that a human must approve, and checks afterwards whether the fix worked.",
    problem:
      "When a network misbehaves the hard questions are where it started, what is only a symptom, and whether the fix worked. Dashboards show many correlated red lines, and LLM chat over raw logs can give confident answers with nothing to back them up.",
    whyItMatters:
      "An on-call engineer can only act on an AI diagnosis they can check. Showing the evidence, including what contradicts the conclusion, makes that possible.",
    solution:
      "Keep observed facts, derived correlations, AI-generated hypotheses and verified conclusions separate. Run deterministic analysis first, give agents narrow typed tools rather than raw access, and require human approval before any action.",
    architecture: {
      caption: "Traffic and service telemetry → deterministic analysis → investigation → human approval → verification.",
      stages: [
        {
          label: "Sources",
          nodes: [
            { label: "Network traffic", detail: "Zeek · Suricata" },
            { label: "Services", detail: "OpenTelemetry · logs · deploys" },
          ],
        },
        {
          label: "Deterministic analysis",
          nodes: [
            { label: "Traffic rules", detail: "scans · beaconing · floods · DNS" },
            { label: "Call paths + signals", detail: "both ends of a call · anomalies" },
          ],
        },
        {
          label: "Agents",
          nodes: [
            { label: "LangGraph engine", detail: "parallel specialists · checkpoints" },
            { label: "Tool registry + MCP", detail: "15 typed tools" },
          ],
        },
        {
          label: "Decide",
          nodes: [{ label: "Hypotheses", detail: "evidence for and against" }],
        },
        {
          label: "Act",
          nodes: [
            { label: "Human approval", detail: "allowlisted fixes only" },
            { label: "Verification", detail: "post-fix telemetry" },
          ],
        },
      ],
      supporting: [{ label: "PostgreSQL · pgvector · Redis · Celery", detail: "storage, retrieval, workers" }],
    },
    implementation: [
      "Per-device traffic rules on connection, DNS, HTTP and alert records, with Community ID linking what Zeek and Suricata saw of the same connection.",
      "IoT-23 evaluator that streams the authors’ labelled Zeek logs and removes the labels before parsing.",
      "Drain3 log-template mining, robust z-score metric anomalies with onset detection, and trace failure-origin analysis.",
      "Hybrid retrieval over runbooks and past incidents: vector search and BM25 fused with reciprocal rank fusion.",
      "OpenAI-compatible, Anthropic, Gemini and Ollama adapters with structured output, retries, fallback and cost tracking.",
      "Argon2id passwords, rotating refresh tokens with reuse detection, role-based access, tenant isolation and redaction.",
      "Call-path analysis compares both ends of every call to separate time lost inside a service from time lost between services.",
      "Benchmark harness on OpenRCA 2.0 with the authors’ scorer: hashed case names, no access to the answer files, a frozen test split.",
      "Live investigation progress over server-sent events in a React operations terminal.",
    ],
    decisions: [
      {
        title: "Deterministic first, LLM second",
        body: "Statistical analysis finds the signals, so the system still works, cheaply and repeatably, when no model is configured.",
      },
      {
        title: "Correlation is not cause",
        body: "A hypothesis becomes verified only after an approved fix measurably restores the degraded signals.",
      },
      {
        title: "Tune on one split, test once",
        body: "Rules were tuned on development data only. The code was then frozen and run once on the held-out part: 12 traffic captures with six unseen malware families, and 296 service faults.",
      },
      {
        title: "Modular monolith",
        body: "One image plus workers running the same code keeps deployment simple, while storage ports let agents read from either the built-in database or live OpenSearch, Prometheus and Tempo.",
      },
    ],
    challenges: [
      "Telling malware that calls its control server from a device that is only retrying. Nexus uses that label too often: 287 of 814 were right.",
      "Telling the originating service apart from the services that only show symptoms.",
      "Faults that look alike: packet corruption shows up as packet loss, and a JVM that runs out of memory looks like any other restart. Nexus finds the service but not the exact fault.",
      "Several faults at once. Nexus usually names one of them.",
      "Avoiding false alarms, checked with healthy control scenarios in the simulator.",
    ],
    results: [
      "IoT-23, 12 held-out captures of real device traffic: 96.7% of malicious device-windows flagged at 96.6% precision, F1 0.967, up from 0.716.",
      "On the same captures, flagging any device with 20 or more connections in five minutes scores the same (0.966). What Nexus adds is a stated reason, and its port-scan label was right 682 of 682 times.",
      "OpenRCA 2.0, 296 held-out cases: exact root cause in 66.5% (95% CI 61.0–71.7%) and the correct service in 88.2%, scored with the benchmark authors’ own code.",
      "On those service faults, a loudest-service baseline reaches 14.5%, and Nexus without call-path analysis 21.6%.",
      "Limits: the malware traffic comes from one lab, and the service faults are injected into the same three systems used for development. Neither predicts accuracy in production. Nexus reads Zeek and Suricata output and does not decode packets itself.",
      "Its own 80-scenario simulator is now only a regression suite, not an accuracy claim.",
    ],
    resources: [
      { label: "How it works without an LLM", href: "https://github.com/madhav921/Nexus/blob/main/docs/HOW_IT_WORKS.md" },
      { label: "Network traffic report", href: "https://github.com/madhav921/Nexus/blob/main/reports/iot23.md" },
      { label: "Service fault report", href: "https://github.com/madhav921/Nexus/blob/main/reports/openrca2.md" },
    ],
    githubUrl: "https://github.com/madhav921/Nexus",
    liveDemoUrl: "https://nexus-incident-intelligence-three.vercel.app",
    documentationUrl: "https://github.com/madhav921/Nexus#readme",
  },
  {
    slug: "pashu-aadhaar",
    order: 2,
    featured: true,
    title: "Pashu-Aadhaar",
    subtitle: "Serverless AI identity platform for livestock",
    summary:
      "Biometric identity for cattle from muzzle prints — in-browser YOLOv8 detection, CLIP embeddings with k-NN vector search, and a voice GenAI veterinary copilot on AWS serverless.",
    categories: ["AI / ML", "Computer Vision", "Software Engineering"],
    context: "Team project",
    coverImage: "/images/projects/pashu-aadhaar/cover.svg",
    coverAlt:
      "Illustration: an animal muzzle pattern scanned into a 512-dimensional embedding and matched against a vector index.",
    gallery: [],
    technologies: [
      "React + TypeScript",
      "ONNX Runtime Web",
      "YOLOv8",
      "Amazon SageMaker (CLIP)",
      "Amazon OpenSearch",
      "AWS Lambda",
      "API Gateway + Cognito",
      "DynamoDB",
      "Amazon Bedrock",
      "EventBridge",
    ],
    metrics: [
      { value: "99.5%", label: "mAP@50 muzzle detection" },
      { value: "512-d", label: "biometric embeddings" },
      { value: "<1 s", label: "identity verification" },
      { value: "10", label: "AWS Lambda functions" },
    ],
    highlights: [
      "Offline-capable React platform backed by 10 AWS Lambda functions and 10+ AWS services.",
      "YOLOv8 cow and muzzle detection running in the browser via ONNX Runtime Web — 99.5% mAP@50 for muzzle detection, no server inference cost.",
      "SageMaker CLIP embeddings (512-d) matched with OpenSearch similarity search for sub-second identity verification.",
      "Semantically chunked Bedrock RAG pipeline powering a voice-driven GenAI veterinary copilot.",
      "Fraud scoring, disease-outbreak monitoring and six role-based dashboards for farmers, agents, vets, insurers and government.",
    ],
    overview:
      "Pashu-Aadhaar gives individual animals a verifiable digital identity using the muzzle — a biometric that, like a fingerprint, is unique per animal. The field app detects the cow and its muzzle directly in the browser, a CLIP model on SageMaker turns the muzzle print into an embedding, and OpenSearch finds the matching identity in under a second. A Bedrock-powered copilot adds voice-driven veterinary guidance on top of the same platform.",
    problem:
      "Identifying an individual animal reliably — for records, insurance, loans or health tracking — needs an identifier that can't be lost or swapped, and a system that works from a phone in the field.",
    whyItMatters:
      "A biometric identity tied to an animal’s health and insurance history makes records trustworthy and reduces fraud, and field users need it to work on everyday devices with patchy connectivity.",
    solution:
      "Treat the muzzle pattern as a biometric. Detect the cow and muzzle in the browser with YOLOv8 (ONNX Runtime Web), embed the muzzle with CLIP on SageMaker, and resolve identity with vector similarity search in OpenSearch — behind a serverless AWS backend with a Bedrock GenAI copilot.",
    architecture: {
      caption: "Detect in the browser → embed on SageMaker → match in OpenSearch, with a parallel GenAI copilot path.",
      stages: [
        {
          label: "Client",
          nodes: [
            { label: "React + TypeScript", detail: "offline-capable · 7 languages" },
            { label: "YOLOv8 (ONNX Web)", detail: "cow + muzzle detection in-browser" },
          ],
        },
        {
          label: "Serverless API",
          nodes: [
            { label: "API Gateway + Cognito", detail: "JWT auth · 6 roles" },
            { label: "AWS Lambda", detail: "10 functions" },
          ],
        },
        { label: "Embed", nodes: [{ label: "SageMaker CLIP", detail: "512-d muzzle embedding" }] },
        {
          label: "Identity & data",
          nodes: [
            { label: "OpenSearch", detail: "vector similarity · sub-second" },
            { label: "DynamoDB + S3", detail: "records · images" },
          ],
        },
      ],
      supporting: [
        { label: "Amazon Bedrock", detail: "RAG veterinary copilot · voice in/out" },
        { label: "EventBridge", detail: "scheduled outbreak monitoring" },
      ],
    },
    implementation: [
      "In-browser YOLOv8 cow detection and a custom muzzle detector via ONNX Runtime Web, with guided multi-step enrollment capture.",
      "CLIP embeddings on SageMaker combining muzzle, body and texture features; OpenSearch similarity search with a fixed match threshold.",
      "Serverless backend: API Gateway with a Cognito authorizer, 10 Lambda functions, DynamoDB tables and S3 for images.",
      "Bedrock-based veterinary copilot with semantic-chunked RAG, voice input (Web Speech API) and spoken responses.",
      "Five-part fraud score (agent behaviour, device trust, location, image quality, duplicate embeddings) and EventBridge-scheduled outbreak detection.",
    ],
    decisions: [
      {
        title: "Embeddings + vector search instead of a closed-set classifier",
        body: "New animals are enrolled by inserting a vector — no retraining per animal — and verification becomes a nearest-neighbour lookup.",
      },
      {
        title: "Detection in the browser",
        body: "Running YOLOv8 through ONNX Runtime Web removes server inference cost and gives agents real-time overlays while capturing.",
      },
      {
        title: "Serverless backend",
        body: "Lambda functions keep the platform pay-per-use and let each capability (enrollment, search, copilot, monitoring) scale independently.",
      },
    ],
    challenges: {
      placeholder:
        "Add 2–3 concrete engineering challenges (e.g. image quality in the field, match-threshold tuning, cold starts).",
    },
    results: [
      "99.5% mAP@50 for muzzle detection.",
      "Sub-second identity verification over 512-d embeddings.",
      "Voice-driven GenAI veterinary copilot on a semantically chunked RAG pipeline.",
    ],
    githubUrl: "https://github.com/madhav921/Livestock-Track-AI",
    githubLabel: "GitHub (team repo)",
  },
  {
    slug: "incident-triage",
    order: 3,
    featured: true,
    title: "Multi-Agent Log Intelligence",
    subtitle: "Agentic incident triage & root-cause investigation",
    summary:
      "Scheduled multi-agent system that investigates logs through an 8-tool MCP layer, correlates trace IDs, deduplicates recurring incidents and alerts on Slack with MTTR tracking.",
    categories: ["Agentic AI", "Software Engineering"],
    coverImage: "/images/projects/incident-triage/cover.svg",
    coverAlt:
      "Illustration: an orchestrator coordinating agents that query log streams through tools and converge on a root cause.",
    gallery: [],
    technologies: ["Python", "MCP", "LLMs", "OpenSearch", "Docker", "GitHub Actions", "Slack"],
    metrics: [
      { value: "8", label: "MCP investigation tools" },
      { value: "Trace-ID", label: "cross-service correlation" },
      { value: "MTTR", label: "tracked per incident" },
    ],
    highlights: [
      "Cron-based multi-agent orchestration with cooldowns and overlap guards.",
      "8-tool MCP layer for iterative, tool-driven log investigation.",
      "Trace-ID correlation for root-cause investigation across services.",
      "History-aware triage with recurrence detection and deduplication.",
      "MTTR tracking and automated Slack alerts.",
    ],
    overview:
      "An agentic incident-triage system: on a schedule, agents pull fresh errors from the log store, investigate them iteratively through a set of MCP tools, follow trace IDs to find the originating failure, check incident history to avoid duplicate alerts, and post a triaged summary to Slack.",
    problem:
      "Engineers lose time reading through noisy logs to work out whether an error is new, which service caused it, and whether it is already being handled.",
    whyItMatters:
      "Faster, deduplicated triage reduces alert fatigue and mean time to resolution (MTTR).",
    solution:
      "Give LLM agents a constrained toolset (via MCP) to query logs the way an engineer would, correlate events by trace ID, and compare against past incidents before alerting.",
    architecture: {
      caption: "Scheduled agents investigate through MCP tools and alert only on new or recurring incidents.",
      stages: [
        {
          label: "Scheduler",
          nodes: [{ label: "Cron orchestrator", detail: "cooldowns · overlap guards" }],
        },
        {
          label: "Agents",
          nodes: [{ label: "LLM agents", detail: "multi-agent investigation loop" }],
        },
        {
          label: "Tool layer",
          nodes: [{ label: "MCP server", detail: "8 investigation tools" }],
        },
        {
          label: "Data",
          nodes: [{ label: "OpenSearch logs", detail: "trace-ID correlation" }],
        },
        {
          label: "Triage & output",
          nodes: [
            { label: "Incident history", detail: "recurrence · dedup" },
            { label: "Slack alerts", detail: "+ MTTR tracking" },
          ],
        },
      ],
      supporting: [{ label: "Docker · GitHub Actions", detail: "packaging and CI" }],
    },
    implementation: [
      "Cron-driven orchestrator with per-job cooldowns and guards that prevent overlapping runs.",
      "MCP server exposing 8 tools that agents call iteratively to search, filter and expand log context.",
      "Trace-ID correlation to connect symptoms in one service to the originating failure.",
      "Incident history store used for recurrence detection and deduplication before alerting.",
      "Slack notifications and MTTR tracking for each incident.",
    ],
    decisions: [
      {
        title: "Tools over raw context",
        body: "Agents query logs through narrow MCP tools rather than receiving huge log dumps, keeping investigations iterative and grounded in real data.",
      },
      {
        title: "Guarded scheduling",
        body: "Cooldowns and overlap guards stop the same incident from being investigated (and alerted) repeatedly.",
      },
      {
        title: "History-aware alerting",
        body: "Checking past incidents before posting turns repeated failures into recurrence signals instead of new noise.",
      },
    ],
    challenges: {
      placeholder: "Add concrete challenges (e.g. bounding agent loops, tool design, false-positive control).",
    },
    results: [
      "Automated, deduplicated incident triage with Slack delivery.",
      "MTTR tracked per incident.",
    ],
  },
  {
    slug: "stmtforge",
    order: 7,
    featured: true,
    title: "StmtForge",
    subtitle: "Privacy-first financial statement parser · open source",
    summary:
      "Published Python package that turns Indian credit-card PDF statements into structured data — fully offline, with OCR and local-LLM fallbacks and a Streamlit dashboard.",
    categories: ["AI / ML", "Software Engineering"],
    context: "Open source · published on PyPI",
    coverImage: "/images/projects/stmtforge/cover.svg",
    coverAlt:
      "Illustration: a PDF statement flowing through a parser chain into structured JSON records and a local dashboard.",
    gallery: [],
    technologies: [
      "Python",
      "pdfplumber",
      "OCR (Tesseract)",
      "Ollama / local LLMs",
      "SQLite",
      "Streamlit",
      "Plotly",
      "PyPI",
    ],
    metrics: [
      { value: "9", label: "dedicated bank parsers" },
      { value: "100%", label: "local processing" },
      { value: "PyPI", label: "pip install stmtforge" },
    ],
    highlights: [
      "Published to PyPI as an installable package with a CLI.",
      "Offline OCR and local-LLM parsing of unstructured credit-card PDF statements into structured data.",
      "Hybrid extraction chain: bank parser → table extraction → OCR → local LLM.",
      "Local Streamlit dashboard so confidential documents never leave the machine.",
    ],
    overview:
      "StmtForge is an independently built and maintained open-source package. It reads credit-card statements from Indian banks — including password-protected PDFs — extracts transactions into structured records, categorizes and deduplicates them, and serves a local analytics dashboard. Everything runs on the user’s machine.",
    problem:
      "Credit-card statements arrive as PDFs in a different layout for every bank, often password-protected. Turning them into usable data usually means manual entry or uploading sensitive financial documents to a cloud service.",
    whyItMatters:
      "Financial statements are among the most sensitive documents people own. A useful parser has to be accurate across many formats without sending that data anywhere.",
    solution:
      "A layered extraction chain that tries deterministic, bank-specific parsing first and falls back to table extraction, OCR and finally a local LLM — producing structured records stored locally and explored through a local dashboard.",
    architecture: {
      caption: "Ingest → decrypt → layered extraction → normalize → local analytics. No cloud calls in the data path.",
      stages: [
        {
          label: "Ingest",
          nodes: [
            { label: "Local folder", detail: "PDF statements" },
            { label: "Gmail (optional)", detail: "read-only OAuth2" },
          ],
        },
        {
          label: "Prepare",
          nodes: [{ label: "Decrypt + detect", detail: "password PDFs · card detection" }],
        },
        {
          label: "Extraction chain",
          nodes: [
            { label: "Bank parsers", detail: "9 dedicated" },
            { label: "Tables → OCR", detail: "fallbacks" },
            { label: "Local LLM", detail: "last resort" },
          ],
        },
        {
          label: "Normalize",
          nodes: [{ label: "Categorize + dedupe", detail: "rules · hash-based" }],
        },
        {
          label: "Use",
          nodes: [
            { label: "Structured data", detail: "SQLite · JSON/CSV" },
            { label: "Streamlit dashboard", detail: "local only" },
          ],
        },
      ],
    },
    implementation: [
      "Dedicated parsers for HDFC, ICICI, SBI Card, Axis, Kotak, Yes, CSB, Federal and IDFC First; a generic parser with LLM fallback for others.",
      "Decryption of password-protected statements and automatic card detection with a user card registry.",
      "Rule-based transaction categorization and hash-based deduplication.",
      "CLI commands: stmtforge init, stmtforge run (--local, --full or --folder <path>) and stmtforge dashboard.",
      "PII redaction in logs and no telemetry.",
    ],
    decisions: [
      {
        title: "Local-first by design",
        body: "OCR and LLM inference run locally so confidential statements are never transmitted to a cloud service.",
      },
      {
        title: "Deterministic first, AI last",
        body: "Bank-specific parsers are fast and exact; OCR and the local LLM are used only when deterministic extraction fails.",
      },
      {
        title: "Ship as a package",
        body: "Publishing to PyPI with a CLI makes it installable and usable by others, not just a personal script.",
      },
    ],
    challenges: [
      "Every bank uses a different statement layout, so extraction is layered rather than one-size-fits-all.",
      "Password-protected PDFs must be decrypted before any parsing can happen.",
      "Statements fetched twice or overlapping periods require deduplication to keep totals correct.",
    ],
    results: [
      "Public, installable package on PyPI with dedicated parsers for 9 banks.",
      "End-to-end offline pipeline from PDF to dashboard.",
    ],
    githubUrl: "https://github.com/madhav921/Card-Statement-Analyser",
    packageUrl: "https://pypi.org/project/stmtforge/",
    documentationUrl: "https://github.com/madhav921/Card-Statement-Analyser#readme",
    install: ["pip install stmtforge", "stmtforge init", "stmtforge run --local", "stmtforge dashboard"],
    installNote: "Requires Python 3.11+. Optional extras: stmtforge[gmail], stmtforge[ocr], stmtforge[all].",
  },
  {
    slug: "revac",
    order: 4,
    featured: true,
    title: "REVAC",
    subtitle: "Robotic Electric Vehicle Autonomous Charger · Inter IIT Gold",
    summary:
      "A 6-DOF robotic arm that finds an EV's charging port with computer vision, estimates its depth and orientation, and plugs in autonomously — Gold at the Jaguar Land Rover challenge, Inter IIT Tech Meet 11.0.",
    categories: ["Embedded / Robotics", "Computer Vision", "AI / ML"],
    context: "Inter IIT Tech Meet 11.0 · Gold Medal · Team IIT Kanpur",
    coverImage: "/images/projects/revac/cover.webp",
    coverAlt: "CAD render of the REVAC 6-DOF robotic charging arm on its pedestal.",
    gallery: [
      {
        src: "/images/projects/revac/link-geometry.webp",
        alt: "CAD render of the arm beside its workspace bounding box and a link-length diagram with segment masses.",
        caption: "Link geometry sized to cover the parking bounding box with the shortest links.",
        illustrative: false,
      },
      {
        src: "/images/projects/revac/actuator.webp",
        alt: "Slide showing the cycloidal drive, a NEMA-34 stepper motor and a rotary encoder.",
        caption: "Actuator design: stepper/servo motors with cycloidal drives and rotary encoders.",
        illustrative: false,
      },
      {
        src: "/images/projects/revac/electronics.webp",
        alt: "Wiring diagram: power supply, Raspberry Pi 4 with cameras, Arduino Mega and stepper drivers.",
        caption: "Electronics: Raspberry Pi 4 for vision, Arduino Mega driving the joints.",
        illustrative: false,
      },
      {
        src: "/images/projects/revac/port-door-flow.webp",
        alt: "Flow diagram from RFID read to station server, JLR database, JLR app and charger activation.",
        caption: "Autonomous port-door flow: RFID → station server → JLR database → app → charger.",
        illustrative: false,
      },
      {
        src: "/images/projects/revac/trajectory.webp",
        alt: "MATLAB 3D plot of the arm's initial and final positions with quintic and trapezoidal trajectory segments.",
        caption: "Trajectory generation: quintic polynomial approach, linear insertion.",
        illustrative: false,
      },
    ],
    technologies: [
      "YOLOv5",
      "CNN pose estimation",
      "Stereo triangulation",
      "Inverse kinematics",
      "MATLAB / Simulink",
      "Gazebo",
      "Raspberry Pi 4",
      "Arduino Mega",
      "Fusion 360",
    ],
    metrics: [
      { value: "92%", label: "port detection (YOLOv5)" },
      { value: "97%", label: "depth estimation accuracy" },
      { value: "0.45°", label: "pose-estimation MSE" },
      { value: "1.12 Wh", label: "energy per charge cycle" },
    ],
    highlights: [
      "Custom YOLOv5 port detector — 92% accuracy, trained on 300+ images.",
      "Depth from a pair of calibrated monocular cameras on the end-effector via triangulation — 97% accuracy.",
      "CNN orientation estimator (500+ training images) with 0.45° mean squared error — chosen over geometric (71.4%) and point-cloud approaches.",
      "Analytical inverse kinematics, port-lid collision avoidance and quintic-polynomial trajectories, validated in MATLAB/Simulink and Gazebo.",
      "Topology-optimized aluminium endoskeleton (31% lighter), 1:40 cycloidal drives and a spring-recoil safety mechanism.",
      "Led the IIT Kanpur team (10+ members) across Inter IIT Tech Meet challenges — Gold here, alongside Silver (10.0) and Bronze (11.0) finishes.",
    ],
    overview:
      "REVAC is our team’s answer to Jaguar Land Rover’s robotic charging challenge at Inter IIT Tech Meet 11.0: design and simulate an arm that detects a car’s charging port, reaches it with inverse kinematics, plugs in, and returns home. The solution combined a custom vision stack, analytical motion planning and a compact, low-power mechanical design — and won Gold.",
    problem:
      "As cars become autonomous, the charging station has to be autonomous too: the arm must find a port on cars parked at slightly different positions and angles, open it, and insert the plug precisely without colliding with the port lid.",
    whyItMatters:
      "Hands-free charging removes the last manual step in an autonomous-vehicle journey — and it must be safe, cheap to run and robust to misaligned parking and real-world knocks.",
    solution:
      "A 6-DOF revolute arm with two monocular cameras at the end-effector. YOLOv5 finds the port’s (x, y), triangulation gives depth, and a CNN estimates orientation from a close-up image. Analytical inverse kinematics plus a linear final approach inserts the plug, while an RFID-triggered flow opens the port door and bills the user through the JLR app.",
    architecture: {
      caption: "Vehicle identification → vision → motion planning → actuation, with billing through the JLR app.",
      stages: [
        { label: "Identify", nodes: [{ label: "RFID / VIN", detail: "station server → JLR database" }] },
        {
          label: "Perceive",
          nodes: [
            { label: "YOLOv5", detail: "port (x, y) · 92%" },
            { label: "Stereo triangulation", detail: "depth (z) · 97%" },
            { label: "CNN", detail: "orientation · 0.45° MSE" },
          ],
        },
        {
          label: "Plan",
          nodes: [
            { label: "Inverse kinematics", detail: "analytical · DH parameters" },
            { label: "Trajectory", detail: "quintic + linear insertion" },
          ],
        },
        {
          label: "Actuate",
          nodes: [{ label: "6-DOF arm", detail: "steppers + cycloidal drives · encoders" }],
        },
      ],
      supporting: [
        { label: "JLR InControl app", detail: "charge time, notifications, billing" },
        { label: "Recoil mechanism", detail: "accelerometer-triggered plug release" },
      ],
    },
    implementation: [
      "Port detection: custom-trained YOLOv5 (300+ training images, 30+ test images) — 92% accuracy.",
      "Depth: disparity from a pair of calibrated monocular cameras with triangulation — 97% accuracy at test distance.",
      "Orientation: three approaches compared — geometric (71.4%), point cloud from a depth camera (costly setup) and a CNN trained on 500+ images (0.45° MSE), which became the final approach.",
      "Motion: Denavit–Hartenberg parameters, forward and analytical inverse kinematics, PID control, port-lid collision avoidance by discarding IK solutions that enter a control volume, quintic-polynomial trajectories with a < 0.1 m/s linear insertion.",
      "Simulation in MATLAB/Simulink and Gazebo; electronics built around a Raspberry Pi 4 (vision) and an Arduino Mega with stepper drivers and rotary encoders.",
    ],
    decisions: [
      {
        title: "Articulated 6-DOF arm over Cartesian or parallel designs",
        body: "Compared against lead-screw Cartesian and delta-style parallel robots; the articulated arm gave the largest workspace and payload in the most compact footprint.",
      },
      {
        title: "Cameras on the end-effector, not a depth sensor",
        body: "Two monocular cameras with triangulation avoided an expensive depth-camera setup while reaching 97% depth accuracy.",
      },
      {
        title: "Cycloidal drives for self-locking",
        body: "A 1:40 cycloidal reduction holds the arm in position through gearbox friction without drawing power — part of a 1.12 Wh-per-cycle budget.",
      },
      {
        title: "Analytical IK",
        body: "Closed-form inverse kinematics is computationally cheap and lets the planner enumerate and reject solutions that would hit the port lid.",
      },
    ],
    challenges: [
      "Cars can park misaligned (designed for up to 20° tilt), so the mount point had to keep the port visible from anywhere in the bounding box.",
      "Stereo depth is only accurate beyond ~60 cm, which constrained where the arm can start its approach.",
      "A geometric pose estimate needed six circles detected reliably and reached only 71.4% — driving the switch to a learned estimator.",
      "The charging cable’s bend radius and twisting had to be managed outside the arm with bearing clips and slack between links.",
    ],
    results: [
      "Gold Medal — Jaguar Land Rover Robotic Arm Charging Challenge, Inter IIT Tech Meet 11.0.",
      "Vision stack: 92% port detection, 97% depth accuracy, 0.45° orientation MSE.",
      "Mechanical design: 31% weight reduction from the internal truss, 0.45 mm maximum deformation under 200 Nm, 1.12 Wh per charging cycle.",
    ],
    githubUrl: "https://github.com/madhav921/ccs2-port-detection",
    githubLabel: "GitHub (computer vision)",
  },
  {
    slug: "humanoid-vision",
    order: 6,
    featured: false,
    title: "Automi Humanoid Vision",
    subtitle: "Robot perception for Team Humanoid, IIT Kanpur",
    summary:
      "Computer vision for Team Humanoid’s biped Automi — ROS + OpenCV perception for FIRA HuroCup events, and 3D perception from depth maps and point clouds with PointNet classification for grasping.",
    categories: ["Computer Vision", "Embedded / Robotics", "AI / ML"],
    context: "Team Humanoid, IIT Kanpur · 2021 – 2023",
    coverImage: "/images/projects/humanoid-vision/cover.svg",
    coverAlt: "Illustration: a point cloud with segmented, measured objects beside a robot arm reaching for a target object.",
    gallery: [],
    technologies: ["Python", "C++", "ROS", "OpenCV", "Dynamixel", "MATLAB / Simulink", "Depth maps", "Point clouds", "PointNet"],
    metrics: [
      { value: "21-DOF", label: "biped humanoid" },
      { value: "90.8%", label: "PointNet 4-class accuracy" },
      { value: "5", label: "FIRA HuroCup event pipelines" },
      { value: "₹3L", label: "funding from Noccarc Robotics" },
    ],
    highlights: [
      "FIRA HuroCup event vision in ROS + OpenCV: archery, marathon, sprint, weightlifting and obstacle run.",
      "Archery: segmenting the rotating target, estimating its centre and angular velocity, and timing the shot.",
      "Marathon and sprint: contour-based line tracking and line fitting to keep the biped on course; colour-threshold obstacle detection.",
      "Grasping: converting depth maps into 2.5D point clouds, segmenting and measuring objects.",
      "Trained PointNet for four-class 3D object classification at 90.8% accuracy.",
      "RGB-D point-cloud registration to localise grasp points for FIRA HuroCup events.",
      "Built the hardware–software interface for Dynamixel servo control; integrated gesture recognition and object tracking.",
      "Simulated position-control algorithms in Simulink from the robot’s URDF and contributed to LIPM-based dynamic gait generation.",
      "As Team Head, led Computer Vision & Electronics, supervised a two-tier team, managed an INR 10 lakh budget and secured INR 3 lakh funding from Noccarc Robotics plus industry support from Ansys.",
    ],
    overview:
      "Automi is Team Humanoid’s biped robot, built to compete in FIRA HuroCup events that mimic everyday human tasks. As Team Head for AI & Electronics, I worked on its perception: ROS nodes that turn camera frames into targets, lines and obstacles for each event, and a grasping track that moves from 2D images to 3D understanding with depth maps, point clouds and PointNet.",
    problem:
      "A walking humanoid has a shaky, low-mounted camera and limited compute, yet every event needs fast, reliable perception — a moving target to hit, a line to follow, weights to find, obstacles to avoid.",
    whyItMatters:
      "Perception is what turns a biped that can walk into one that can compete — and 3D understanding is the prerequisite for grasping and manipulation.",
    solution:
      "Lightweight, event-specific OpenCV pipelines published as ROS topics to the motion stack, and a depth-to-point-cloud pipeline with segmentation, dimension estimation and a PointNet classifier for grasping.",
    architecture: {
      caption: "Camera → event-specific perception → ROS topics → motion, with a 3D track for grasping.",
      stages: [
        { label: "Sense", nodes: [{ label: "Camera frames", detail: "RGB / depth" }] },
        {
          label: "Perceive",
          nodes: [
            { label: "HuroCup pipelines", detail: "thresholding · contours · line fit" },
            { label: "Point clouds", detail: "depth → 2.5D · segmentation" },
          ],
        },
        {
          label: "Understand",
          nodes: [
            { label: "Targets & lines", detail: "centre · angular velocity · heading" },
            { label: "PointNet", detail: "4 classes · 90.8%" },
          ],
        },
        { label: "Act", nodes: [{ label: "ROS motion stack", detail: "gait · aim · grasp" }] },
      ],
    },
    implementation: [
      "Archery: HSV thresholding and contour moments locate the rotating target; its angular velocity is measured to time the shot.",
      "Marathon / sprint: thresholded contours and cv2.fitLine give the line’s position and heading for steering.",
      "Obstacle run and weightlifting: tunable colour segmentation and bounding-rectangle detection, published as ROS direction commands.",
      "Grasping-I: depth images converted to point clouds, objects segmented and measured, and classified with PointNet.",
    ],
    decisions: [
      {
        title: "Classical CV on the robot",
        body: "Thresholding and contour pipelines run in real time on the robot’s limited onboard compute, where heavier deep models could not.",
      },
      {
        title: "ROS as the contract",
        body: "Each event’s vision node publishes simple topics (coordinates, directions), so perception and motion teams could work independently.",
      },
    ],
    challenges: {
      placeholder: "Add challenges (camera shake while walking, lighting at competition venues, compute limits).",
    },
    results: [
      "Perception pipelines for five FIRA HuroCup events on Automi.",
      "90.8% accuracy for four-class 3D object classification with PointNet.",
      "INR 3 lakh in funding from Noccarc Robotics and industry support from Ansys for the team.",
    ],
    githubUrl: "https://github.com/madhav921/Team_Humanoid_Self",
    githubLabel: "GitHub (Grasping-I)",
  },
  {
    slug: "gic-financial-intelligence",
    order: 5,
    featured: true,
    title: "GIC Plan-to-Perform Engine",
    subtitle: "Commodity forecasting & financial intelligence platform",
    summary:
      "Turns commodity-market signals into P&L impact: SARIMAX + XGBoost forecasts for 12 commodities, a driver-based P&L model, 10,000-run Monte Carlo risk and an explainable executive dashboard.",
    categories: ["AI / ML", "Software Engineering"],
    context: "Built at Jaguar Land Rover · public version",
    coverImage: "/images/projects/gic-financial-intelligence/cover.svg",
    coverAlt: "Illustration: commodity price forecasts with confidence bands feeding a P&L waterfall and a Monte Carlo risk distribution.",
    gallery: [],
    technologies: ["Python", "XGBoost", "SARIMAX", "Monte Carlo", "Polars + Parquet", "FastAPI", "Streamlit", "Plotly", "pytest"],
    metrics: [
      { value: "12", label: "commodities forecast" },
      { value: "7%", label: "best MAPE (backtest)" },
      { value: "10,000", label: "Monte Carlo runs" },
      { value: "<1 s", label: "shock → EBIT recalculation" },
    ],
    highlights: [
      "SARIMAX + XGBoost ensemble forecasts for 12 commodities, with regime detection and adaptive weighting.",
      "Driver-based financial model: revenue with price elasticity, BOM-weighted COGS and monthly P&L.",
      "10,000-run Monte Carlo simulation for EBIT ranges, VaR and CVaR, plus scenario and hedge analysis.",
      "Governance layer: audit trail, feature-importance explainability and narrative reports.",
      "FastAPI service and Streamlit dashboard; real market data from Yahoo Finance, FRED and CCXT; pytest suite.",
    ],
    overview:
      "GIC is a five-layer planning engine — data, predictive models, financial drivers, simulation and governance — that translates movements in commodity markets into quantified, explainable P&L impact. It is the public version of the financial intelligence work I built at Jaguar Land Rover, running on real market data and synthetic, calibrated financials.",
    problem:
      "Commodity price swings move automotive EBIT, but finance teams typically see the impact days after the market moves and make hedging calls on intuition.",
    whyItMatters:
      "Quantifying the P&L effect of a commodity shock in seconds — with honest uncertainty ranges — makes planning and hedging decisions faster and defensible.",
    solution:
      "Forecast each commodity with a SARIMAX + XGBoost ensemble, push forecasts through a driver-based P&L model, and run Monte Carlo simulation to express results as probabilistic ranges with explanations.",
    architecture: {
      caption: "Five layers: data → forecasts → financial drivers → simulation → governance.",
      stages: [
        { label: "Data", nodes: [{ label: "Market data", detail: "Yahoo Finance · FRED · CCXT" }, { label: "Polars + Parquet", detail: "pipeline · cache" }] },
        { label: "Forecast", nodes: [{ label: "SARIMAX + XGBoost", detail: "12 commodities · regime-aware" }] },
        { label: "Financials", nodes: [{ label: "Driver-based P&L", detail: "elasticity · BOM-weighted COGS" }] },
        { label: "Risk", nodes: [{ label: "Monte Carlo", detail: "10,000 runs · VaR / CVaR" }] },
        { label: "Serve", nodes: [{ label: "FastAPI + Streamlit", detail: "explainability · reports" }] },
      ],
    },
    implementation: [
      "Eight-stage commodity pipeline: fetch, clean, feature engineering, regime detection (Hurst exponent), ensemble training and backtesting.",
      "Revenue, COGS and P&L generators driven by forecast commodity indices and demand forecasts.",
      "Scenario engine with preset shocks, hedge optimisation and risk metrics from 10,000 simulations.",
      "Immutable audit logs and an explainability engine producing feature importance and narrative summaries.",
    ],
    decisions: [
      {
        title: "Ensemble of statistical and ML models",
        body: "SARIMAX captures seasonality and trend; XGBoost captures non-linear drivers — blended with regime-aware weighting.",
      },
      {
        title: "Ranges, not point estimates",
        body: "Monte Carlo turns forecasts into calibrated confidence intervals, so decisions account for uncertainty.",
      },
    ],
    challenges: [
      "Forecast accuracy varies widely by commodity — stable metals forecast well, volatile ones like natural gas do not.",
      "Keeping recalculation interactive while running thousands of simulations.",
    ],
    results: [
      "Backtested MAPE as low as 7% on the most stable commodities.",
      "Commodity shock to EBIT recalculation in under a second in the dashboard.",
    ],
    githubUrl: "https://github.com/madhav921/GIC_Financial_Intelligence",
    documentationUrl: "https://github.com/madhav921/GIC_Financial_Intelligence/blob/main/docs/ARCHITECTURE_GUIDE.md",
  },
  {
    slug: "edge-ai-clinical",
    order: 8,
    featured: false,
    title: "Edge-AI Clinical Vision",
    subtitle: "Thermal-imaging diagnostics on the edge",
    summary:
      "ResNet50-InceptionV3 ensemble with Fuzzy-CLAHE preprocessing, integrated into an MLX90640 thermal imaging tool for edge-ready diagnostic inference.",
    categories: ["Computer Vision", "AI / ML", "Embedded / Robotics"],
    coverImage: "/images/projects/edge-ai-clinical/cover.svg",
    coverAlt:
      "Illustration: a low-resolution thermal heatmap passing through contrast enhancement into a two-branch CNN ensemble on an edge device.",
    gallery: [],
    technologies: ["Python", "ResNet50", "InceptionV3", "OpenCV", "Roboflow", "MLX90640"],
    metrics: [
      { value: "95%", label: "diagnostic accuracy" },
      { value: "2-model", label: "CNN ensemble" },
      { value: "Edge", label: "on-device inference" },
    ],
    highlights: [
      "ResNet50-InceptionV3 ensemble for diagnostic classification.",
      "Fuzzy-CLAHE preprocessing to enhance low-contrast medical/thermal images.",
      "95% diagnostic accuracy.",
      "Integrated into an MLX90640 thermal imaging tool, reducing reliance on remote cloud inference.",
    ],
    overview:
      "A computer-vision diagnostic pipeline designed to run close to the sensor. Images are contrast-enhanced with Fuzzy-CLAHE, classified by an ensemble of ResNet50 and InceptionV3, and the model is integrated into a thermal imaging tool built around the MLX90640 sensor.",
    problem:
      "Diagnostic imaging tools that depend on remote cloud inference are slow or unusable where connectivity is limited.",
    whyItMatters:
      "Running inference on or near the device keeps the tool usable on-site and avoids sending medical images over the network.",
    solution:
      "Preprocess with Fuzzy-CLAHE to recover detail in low-contrast images, combine two complementary CNN backbones in an ensemble, and package the pipeline for edge execution alongside an MLX90640 thermal camera.",
    architecture: {
      caption: "Sensor-side pipeline: capture → enhance → ensemble → result, without a cloud round-trip.",
      stages: [
        { label: "Capture", nodes: [{ label: "MLX90640", detail: "thermal sensor array" }] },
        { label: "Preprocess", nodes: [{ label: "Fuzzy-CLAHE", detail: "OpenCV" }] },
        {
          label: "Ensemble",
          nodes: [{ label: "ResNet50" }, { label: "InceptionV3" }],
        },
        { label: "Output", nodes: [{ label: "Diagnosis", detail: "on-device · 95% acc." }] },
      ],
    },
    implementation: {
      placeholder: "Add dataset, training setup, target hardware and the clinical use case.",
    },
    decisions: [
      {
        title: "Ensemble of two backbones",
        body: "ResNet50 and InceptionV3 capture features differently; combining them improves robustness over a single model.",
      },
      {
        title: "Edge-ready processing",
        body: "Running inference locally reduces dependency on remote cloud inference.",
      },
    ],
    challenges: {
      placeholder: "Add concrete challenges (low sensor resolution, compute limits, data imbalance, etc.).",
    },
    results: ["95% diagnostic accuracy.", "Integrated into an MLX90640 thermal imaging tool."],
  },
  {
    slug: "active-colloid-tracking",
    order: 10,
    featured: false,
    title: "Active Colloid Tracking",
    subtitle: "Computer vision for soft-matter research",
    summary:
      "Automated LoG-filtered OpenCV pipeline that extracts dense particle trajectories from raw microscopy video, with custom MSD and VACF analytics — published in Physics of Fluids.",
    categories: ["Research", "Computer Vision"],
    context: "IIT Kanpur research · Physics of Fluids (AIP)",
    coverImage: "/images/projects/active-colloid-tracking/cover.svg",
    coverAlt:
      "Illustration: Janus particles with tracked trajectories overlaid on a microscopy frame and a mean-squared-displacement curve.",
    gallery: [],
    technologies: ["Python", "OpenCV", "Laplacian of Gaussian", "NumPy", "Trajectory analytics"],
    metrics: [
      { value: "AIP", label: "Physics of Fluids publication" },
      { value: "MSD · VACF", label: "custom analytics" },
    ],
    highlights: [
      "Automated LoG-filtered OpenCV pipeline for particle detection and trajectory analysis.",
      "Analysis of dense particle trajectories directly from raw video.",
      "Custom Python analytics for mean-squared displacement (MSD) and velocity autocorrelation (VACF).",
      "Contributed to a peer-reviewed publication in Physics of Fluids.",
    ],
    overview:
      "Research engineering for an experimental study of clusters of self-propelled SiO₂–Pt Janus colloids. The pipeline turns raw microscopy video into particle trajectories and the motion statistics used to characterize how clusters form, move and break apart.",
    problem:
      "Experiments with dense, active particles produce hours of video; tracking particles by hand is slow and inconsistent.",
    whyItMatters:
      "Quantitative trajectories are what turn microscopy footage into physics — motion statistics like MSD and VACF underpin the study’s conclusions.",
    solution:
      "Detect particles with a Laplacian-of-Gaussian filter in OpenCV, link detections into trajectories, and compute MSD and VACF with custom Python analytics.",
    architecture: {
      caption: "Raw video to physical statistics.",
      stages: [
        { label: "Input", nodes: [{ label: "Microscopy video" }] },
        { label: "Detect", nodes: [{ label: "LoG filter", detail: "OpenCV" }] },
        { label: "Track", nodes: [{ label: "Trajectories", detail: "dense particles" }] },
        { label: "Analyse", nodes: [{ label: "MSD" }, { label: "VACF" }] },
      ],
    },
    implementation: {
      placeholder: "Add tracking/linking method details and dataset size.",
    },
    decisions: {
      placeholder: "Add engineering decisions (detector choice, parameter tuning, validation).",
    },
    challenges: {
      placeholder: "Add challenges (dense clusters, occlusion, particle identity through merges).",
    },
    results: [
      "Peer-reviewed publication: “Clustering dynamics of SiO₂–Pt active Janus colloids”, Physics of Fluids (AIP).",
    ],
    paperUrl: "https://doi.org/10.1063/5.0321353",
  },
  {
    slug: "brahma",
    order: 9,
    featured: false,
    title: "BRAHMA",
    subtitle: "Biometric Rapid Automatic Health Monitoring Assistant · Inter IIT Silver",
    summary:
      "A low-cost wearable that continuously streams patient vitals — SpO₂, BP, pulse, ECG, respiration, temperature — to a server and app, scoring risk and alerting doctors when a general-ward patient deteriorates.",
    categories: ["Embedded / Robotics", "Software Engineering"],
    context: "Inter IIT Tech Meet 10.0 · Silver Medal · Silicon Labs Social Entrepreneurship Challenge",
    coverImage: "/images/projects/brahma/cover.webp",
    coverAlt: "Slide showing BRAHMA's wrist unit and its sensor wiring on a patient's chest and finger.",
    gallery: [
      {
        src: "/images/projects/brahma/data-flow.webp",
        alt: "Diagram: patient vitals sent to a server, readings sent to a mobile app, doctor views data.",
        caption: "Data flow: device → server → app → doctor, with alerts when the risk score rises.",
        illustrative: false,
      },
      {
        src: "/images/projects/brahma/respiratory.webp",
        alt: "Slide showing a flex sensor on the chest used to measure respiratory rate.",
        caption: "Respiratory rate from a flex sensor on the chest.",
        illustrative: false,
      },
    ],
    technologies: ["ESP32", "Arduino Nano", "MAX30102 / MAX32664D", "AD8232 ECG", "Flex sensor", "HC-05 Bluetooth", "Mobile app"],
    metrics: [
      { value: "6", label: "vitals monitored continuously" },
      { value: "₹2,875", label: "prototype cost" },
      { value: "Silver", label: "Inter IIT Tech Meet 10.0" },
    ],
    highlights: [
      "Wearable reading SpO₂, BP and pulse (MAX32664D + MAX30102), ECG (AD8232), respiratory rate (chest flex sensor) and temperature.",
      "Integrated six sensors with an Arduino; vitals sent to a central server (HC-05 Bluetooth in the prototype, ESP32 Wi-Fi in the wearable design) and a mobile app for medical staff.",
      "Early-warning risk score across SpO₂, BP, HR, respiration and temperature — Normal / At risk / Alert — with automatic doctor alerts.",
      "Fail-safes: LiPo backup, local buffering during network loss, and flagging of sensor malfunctions.",
      "Designed for end-to-end encrypted health data, with a full business plan and cost model.",
    ],
    overview:
      "BRAHMA was our team’s entry to the Silicon Labs Social Entrepreneurship Challenge at Inter IIT Tech Meet 10.0, where it won Silver. It targets India’s general wards, where too few nurses means a patient’s deterioration can go unnoticed until it becomes an emergency.",
    problem:
      "General-ward patients are checked intermittently, so early signs of deterioration are often missed and patients reach the ICU in critical condition.",
    whyItMatters:
      "Continuous monitoring catches deterioration early and reduces nurses’ workload — but it has to be cheap and portable enough for general wards and home care.",
    solution:
      "A wrist-worn unit with finger, chest and ECG sensors that streams vitals over Wi-Fi to a server, computes a risk score and pushes readings and alerts to a mobile app for medical staff.",
    architecture: {
      caption: "Sensors → wearable → server → app, with risk scoring and alerts.",
      stages: [
        {
          label: "Sense",
          nodes: [
            { label: "MAX32664D + MAX30102", detail: "SpO₂ · BP · pulse" },
            { label: "AD8232 + flex sensor", detail: "ECG · respiration" },
          ],
        },
        { label: "Device", nodes: [{ label: "Arduino Nano + ESP32", detail: "Wi-Fi · LiPo backup · local buffer" }] },
        { label: "Server", nodes: [{ label: "Risk scoring", detail: "Normal / At risk / Alert" }] },
        { label: "Act", nodes: [{ label: "Mobile app", detail: "live vitals · doctor alerts" }] },
      ],
      supporting: [{ label: "Security design", detail: "end-to-end encryption of health data" }],
    },
    implementation: [
      "Sensor suite: MAX32664D + MAX30102 on the finger (SpO₂, BP, pulse), AD8232 with three ECG electrodes, a flex sensor on the chest for respiratory rate and a temperature sensor.",
      "Arduino Nano for acquisition and ESP32 for Wi-Fi, powered by a LiPo battery in a wrist case.",
      "Risk score from per-vital bands (SpO₂, BP, HR, RR, temperature): total 0–3 Normal, 4 At risk, above 4 Alert.",
      "Network loss: readings are stored locally and uploaded when connectivity returns; low-battery and sensor-malfunction warnings go to the app.",
    ],
    decisions: [
      {
        title: "Off-the-shelf sensors",
        body: "Commodity modules kept the prototype at ₹2,875, so the device can be priced for general wards rather than ICUs.",
      },
      {
        title: "Score, don’t just stream",
        body: "Turning raw vitals into a single early-warning score lets one nurse watch many patients and get alerted only when it matters.",
      },
    ],
    challenges: [
      "Keeping data flowing through power cuts and network drops without losing readings.",
      "Distinguishing real deterioration from sensor faults so alerts stay trustworthy.",
    ],
    results: [
      "Silver Medal — Silicon Labs Social Entrepreneurship Challenge, Inter IIT Tech Meet 10.0.",
      "Working prototype monitoring six vitals, with a mobile app, risk scoring and a business plan.",
    ],
    githubUrl: "https://github.com/madhav921/InterIIT_Tech_Meet_10.0_BRAMHA",
    resources: [
      {
        label: "Mid-evaluation report (PDF)",
        href: "https://github.com/madhav921/InterIIT_Tech_Meet_10.0_BRAMHA/blob/main/HP_SL_T10_mid.pdf",
      },
      {
        label: "Final presentation (PDF)",
        href: "https://github.com/madhav921/InterIIT_Tech_Meet_10.0_BRAMHA/blob/main/Inter%20IIT%20Tech%20Meet%2010.0.pdf",
      },
    ],
  },
  {
    slug: "fifa-dashboard",
    order: 11,
    featured: false,
    title: "FIFA Visual Analytics Dashboard",
    subtitle: "Interactive D3 dashboard for 140K+ player records",
    summary:
      "Linked, interactive visualisations of FIFA 15–22 player data — choropleth map, league bars, sunburst, parallel coordinates and word cloud — for scouting and exploration.",
    categories: ["Software Engineering"],
    context: "CS661 Big Data Visual Analytics · IIT Kanpur · team of 9",
    coverImage: "/images/projects/fifa-dashboard/cover.webp",
    coverAlt: "Screenshot of the FIFA dashboard with a world map, sunburst, league bar chart, word cloud and parallel coordinates.",
    gallery: [
      {
        src: "/images/projects/fifa-dashboard/sunburst.webp",
        alt: "Sunburst chart of players by position group and position.",
        caption: "Position-based sunburst — my contribution.",
        illustrative: false,
      },
      {
        src: "/images/projects/fifa-dashboard/parallel-coordinates.webp",
        alt: "Parallel coordinates plot of age, dribbling, pace, rating and wage.",
        caption: "Parallel coordinates with brushing and dragging.",
        illustrative: false,
      },
      {
        src: "/images/projects/fifa-dashboard/architecture.webp",
        alt: "Diagram of the Flask app.py routing year and selection events to the JavaScript chart modules.",
        caption: "Event flow between the Flask backend and linked chart modules.",
        illustrative: false,
      },
    ],
    technologies: ["D3.js", "JavaScript", "Python", "Flask", "Pandas", "GeoJSON"],
    metrics: [
      { value: "8", label: "FIFA editions (15–22)" },
      { value: "110", label: "attributes per player" },
      { value: "5", label: "linked chart types" },
    ],
    highlights: [
      "Merged FIFA 15–22 player data (~19K players per edition, 110 attributes) keyed on player ID, with cleaning and imputation.",
      "Linked views: choropleth map, league bar chart, position sunburst, parallel coordinates and a rating-weighted word cloud.",
      "Brushing, zooming, dragging and year selection, with consistent colour coding across views.",
      "My part: the sunburst chart, overall layout design and integrating the views.",
    ],
    overview:
      "A course project for CS661 (Big Data Visual Analytics) at IIT Kanpur: an interactive dashboard that helps scouts and fans explore where players come from, which leagues they play in, and how their attributes compare.",
    problem: "Player data has dozens of attributes across years and leagues, which is hard to explore in tables.",
    whyItMatters: "Linked, interactive views make it quick to find players with a desired profile — useful for scouting and analysis.",
    solution:
      "A Flask backend serves per-year data; D3 views are linked so a selection in one (country, league, position, attribute range) filters the rest.",
    architecture: {
      caption: "Flask serves the data; D3 modules exchange selection events.",
      stages: [
        { label: "Data", nodes: [{ label: "FIFA 15–22 CSVs", detail: "merged · cleaned" }] },
        { label: "Backend", nodes: [{ label: "Flask app.py", detail: "year & selection requests" }] },
        {
          label: "Views",
          nodes: [
            { label: "Map · bars · sunburst", detail: "D3.js" },
            { label: "PCP · word cloud", detail: "brushing · dragging" },
          ],
        },
      ],
    },
    implementation: [
      "Data merged across editions by player ID, cleaned, imputed and joined with GeoJSON for the world map.",
      "Selection listeners per view (country, ring, bar, word, brush) send requests to Flask, which returns filtered data to every chart.",
    ],
    decisions: [
      {
        title: "Linked views over a single complex chart",
        body: "Each chart answers one question well; linking them lets users combine filters without a complex UI.",
      },
    ],
    challenges: ["Keeping five views consistent and responsive while filters change across years."],
    results: ["Working interactive dashboard with a project report documenting design and contributions."],
    githubUrl: "https://github.com/madhav921/CS661-FIFA-Dashboard-Project",
    resources: [
      {
        label: "Project report (PDF)",
        href: "https://github.com/madhav921/CS661-FIFA-Dashboard-Project/blob/main/CS661_Project_Report_Group3.pdf",
      },
    ],
  },
  {
    slug: "meshmerize",
    order: 12,
    featured: false,
    title: "Meshmerize Line-Maze Robot",
    subtitle: "Autonomous maze-solving line follower · Techfest IIT Bombay",
    summary:
      "A line-following robot that maps a maze on a dry run and replays the shortest path on the actual run — Arduino Mega, line-following sensor array and encoder motors.",
    categories: ["Embedded / Robotics"],
    context: "Techfest IIT Bombay 2021 · IIT Kanpur team",
    coverImage: "/images/projects/meshmerize/cover.webp",
    coverAlt: "Photo of the assembled line-following robot with Arduino Mega, motor driver and sensor array on an acrylic chassis.",
    gallery: [
      {
        src: "/images/projects/meshmerize/cad.webp",
        alt: "CAD render of the robot chassis with wheels, casters and mounting bracket.",
        caption: "CAD model of the chassis.",
        illustrative: false,
      },
      {
        src: "/images/projects/meshmerize/assembled.webp",
        alt: "Photo of the fully assembled mechanical build.",
        caption: "Mechanical assembly.",
        illustrative: false,
      },
    ],
    technologies: ["Arduino Mega", "C++", "Line-following sensors", "Encoder motors", "Motor driver", "Fusion 360"],
    metrics: [
      { value: "2-phase", label: "dry run → actual run" },
      { value: "Arduino", label: "Mega controller" },
    ],
    highlights: [
      "Acrylic chassis sized to competition constraints, 42 mm wheels with N20 encoder gear motors.",
      "Line-following sensor array with an Arduino Mega and motor driver.",
      "Dry-run maze exploration, then shortest-path replay on the actual run.",
      "Custom flex-printed arena for testing; modular algorithm development.",
    ],
    overview:
      "Meshmerize at Techfest, IIT Bombay asks teams to build an autonomous robot that follows a white line through a maze: explore it once in a dry run, then use what it learned to finish the actual run as fast as possible.",
    problem: "Navigate an unknown line maze autonomously and finish the second run in minimum time.",
    whyItMatters: "It combines embedded control, sensing and path optimisation under tight hardware constraints.",
    solution:
      "A compact differential-drive bot with a line sensor array; a dry-run algorithm records turns at junctions, and the actual-run algorithm replays an optimised path.",
    architecture: {
      caption: "Sense → localise on the line → decide at junctions → drive.",
      stages: [
        { label: "Sense", nodes: [{ label: "LFS array", detail: "line position" }] },
        { label: "Control", nodes: [{ label: "Arduino Mega", detail: "line following · junction logic" }] },
        { label: "Plan", nodes: [{ label: "Dry run → actual run", detail: "record · optimise · replay" }] },
        { label: "Actuate", nodes: [{ label: "Encoder motors", detail: "via motor driver" }] },
      ],
    },
    implementation: {
      placeholder: "Add your role in the team and algorithm details (line-position calculation, path optimisation).",
    },
    decisions: {
      placeholder: "Add engineering decisions (sensor count, PID tuning, path shortening rules).",
    },
    challenges: {
      placeholder: "Add challenges (junction detection, speed vs. stability).",
    },
    results: ["Competition submission with full documentation, CAD and run video."],
    githubUrl: "https://github.com/madhav921/Meshmerize_TechfestIITB",
    resources: [
      {
        label: "Documentation (PDF)",
        href: "https://github.com/madhav921/Meshmerize_TechfestIITB/blob/main/Abstract_MM-222116.pdf",
      },
    ],
  },
  {
    slug: "depth-volume-estimation",
    order: 13,
    featured: false,
    title: "Depth-Based Volume Estimation",
    subtitle: "Object dimensions from depth maps · Inter IIT Bronze",
    summary:
      "Estimates the shape, height and volume of objects from a single depth camera — LiDAR depth maps to real-world coordinates, 2.5D point clouds and cross-sections — with PointNet for 3D classification. Bronze at Inter IIT Tech Meet 11.0 (GrowSimplee).",
    categories: ["Computer Vision", "AI / ML"],
    context: "Inter IIT Tech Meet 11.0 · Bronze Medal · GrowSimplee problem statement",
    coverImage: "/images/projects/depth-volume-estimation/cover.svg",
    coverAlt: "Illustration: a depth map heat grid beside a box wireframe with height, width and depth dimension arrows.",
    gallery: [],
    technologies: ["Python", "Kinect V1", "Depth maps", "Point clouds", "OpenCV", "NumPy", "PointNet"],
    metrics: [
      { value: "90.8%", label: "PointNet 4-class accuracy" },
      { value: "2.5D", label: "point clouds from depth" },
      { value: "Bronze", label: "Inter IIT Tech Meet 11.0" },
    ],
    highlights: [
      "Estimated the shape and volume of regular objects from Kinect V1 LiDAR depth maps.",
      "Computed real-world coordinates and object height by segmenting variations in the depth map.",
      "Flattened the 2.5D point cloud to estimate each object’s cross-sectional area through coordinate mapping.",
      "Trained PointNet to classify objects into four classes at 90.8% accuracy.",
    ],
    overview:
      "Our IIT Kanpur team’s entry to the GrowSimplee problem statement at Inter IIT Tech Meet 11.0, which won Bronze. The pipeline turns a single depth camera’s view into object dimensions: depth map to real-world geometry, then height, footprint and volume, with a 3D classifier to recognise the object type.",
    problem: "Estimate the shape and volume of objects from a single depth camera, without touching or manually measuring them.",
    whyItMatters:
      "Contact-free dimensioning from one inexpensive depth sensor makes measuring objects fast and repeatable.",
    solution:
      "Back-project the depth map into real-world coordinates, segment depth variations to get object height, flatten the resulting 2.5D point cloud to measure the cross-section, and combine the two for volume — with PointNet classifying the object’s shape.",
    architecture: {
      caption: "Depth map → real-world geometry → height and cross-section → volume and class.",
      stages: [
        { label: "Sense", nodes: [{ label: "Kinect V1", detail: "LiDAR depth map" }] },
        { label: "Reconstruct", nodes: [{ label: "Real-world coordinates", detail: "2.5D point cloud" }] },
        {
          label: "Measure",
          nodes: [
            { label: "Height", detail: "segmented depth variation" },
            { label: "Cross-section", detail: "flattened point cloud" },
          ],
        },
        {
          label: "Output",
          nodes: [
            { label: "Volume", detail: "height × area" },
            { label: "PointNet", detail: "4 classes · 90.8%" },
          ],
        },
      ],
    },
    implementation: [
      "Depth frames from a Kinect V1 converted into real-world (x, y, z) coordinates.",
      "Objects separated from the background by segmenting variations in depth, giving their height.",
      "The 2.5D point cloud flattened onto the ground plane to estimate cross-sectional area via coordinate mapping.",
      "PointNet trained for four-class 3D object classification (90.8%).",
    ],
    decisions: {
      placeholder: "Add engineering decisions (sensor choice, segmentation thresholds, volume formula per shape).",
    },
    challenges: {
      placeholder: "Add challenges (depth noise at object edges, occlusion, calibration).",
    },
    results: ["Bronze Medal at Inter IIT Tech Meet 11.0 (GrowSimplee).", "90.8% four-class accuracy with PointNet."],
  },
  {
    slug: "rubibot",
    order: 14,
    featured: false,
    title: "RubiBot",
    subtitle: "Autonomous Rubik’s cube solver · Robotics Club × Speedcubing Club",
    summary:
      "A robot that holds and turns a 3×3×3 cube with six stepper motors, detects the scramble with OpenCV and executes the solve — built from scratch by a 20-member team I mentored.",
    categories: ["Embedded / Robotics"],
    context: "Secretary & Project Mentor · Science and Technology Council, IIT Kanpur · 2021 – 2022",
    coverImage: "/images/projects/rubibot/cover.svg",
    coverAlt: "Illustration: an isometric 3×3 cube gripped by six stepper-motor shafts, wired to a controller.",
    gallery: [],
    technologies: ["Arduino", "C++", "NEMA 23 steppers", "TB6600 drivers", "HC-05 Bluetooth", "OpenCV", "Fusion 360", "3D printing"],
    metrics: [
      { value: "6", label: "stepper motors" },
      { value: "20", label: "members mentored" },
      { value: "3", label: "CAD iterations" },
      { value: "₹25K", label: "project budget managed" },
    ],
    highlights: [
      "Mentored 20 members building an autonomous cube-solving robot from scratch.",
      "Six NEMA 23 stepper motors with TB6600 drivers hold and turn each face of the cube.",
      "Automated cube-state detection with OpenCV.",
      "Arduino control with an HC-05 Bluetooth link for data sharing to an app.",
      "Guided three Fusion 360 CAD designs, 3D printing and integration of the actuation system.",
    ],
    overview:
      "RubiBot was a joint project of IIT Kanpur’s Speedcubing Club and Robotics Club. As Secretary and Project Mentor, I guided a team of 20 through building a robot that solves a 3×3×3 Rubik’s cube on its own — from cubing algorithms and CAD to electronics, assembly and testing on real scrambles.",
    problem: "Build a robot that can read a scrambled cube and physically solve it, using affordable motors and a microcontroller.",
    whyItMatters:
      "It is a compact, complete robotics problem — perception, algorithms, mechanics and electronics — and a hands-on way to teach all of them.",
    solution:
      "A frame holding the cube between six stepper-driven grippers, one per face; OpenCV reads the cube’s colours, cubing algorithms from the Speedcubing Club produce the move sequence, and an Arduino drives the steppers through TB6600 drivers.",
    architecture: {
      caption: "Read the cube → plan moves → drive six steppers.",
      stages: [
        { label: "Sense", nodes: [{ label: "Camera + OpenCV", detail: "cube-state detection" }] },
        { label: "Plan", nodes: [{ label: "Cubing algorithms", detail: "move sequence" }] },
        { label: "Control", nodes: [{ label: "Arduino", detail: "HC-05 Bluetooth link" }] },
        { label: "Actuate", nodes: [{ label: "6× NEMA 23", detail: "via TB6600 drivers" }] },
      ],
    },
    implementation: [
      "Six-week plan covering cubing algorithms, Arduino programming, Fusion 360 CAD and hardware–software integration.",
      "Three CAD models of the bot designed in Fusion 360 and 3D-printed.",
      "Arduino, NEMA 23 stepper motors, TB6600 drivers and an HC-05 Bluetooth module integrated into the system.",
      "Cubing algorithms developed by the Speedcubing Club executed on the bot.",
    ],
    decisions: {
      placeholder: "Add engineering decisions (gripper design, stepper vs servo, solving method).",
    },
    challenges: {
      placeholder: "Add challenges (gripper slip, motor torque, colour detection under lighting).",
    },
    results: ["A working autonomous cube-solving robot built by a 20-member team within a ₹25,000 budget."],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
export const featuredProjects = sortedProjects.filter((p) => p.featured);
