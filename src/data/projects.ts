import type { Project, ProjectCategory } from "@/types";

/**
 * Projects and case studies.
 *
 * Rules followed here:
 *  - Every metric and claim comes from the resume (via the portfolio brief) or,
 *    for StmtForge, from the public PyPI listing.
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
    slug: "pashu-aadhaar",
    order: 1,
    featured: true,
    title: "Pashu-Aadhaar",
    subtitle: "Serverless AI identity platform for livestock",
    summary:
      "Biometric identity for cattle from muzzle images — YOLOv8 + CLIP embeddings, k-NN vector search and a voice GenAI health copilot on AWS serverless.",
    categories: ["AI / ML", "Computer Vision", "Software Engineering"],
    coverImage: "/images/projects/pashu-aadhaar/cover.svg",
    coverAlt:
      "Illustration: an animal muzzle pattern scanned into a 512-dimensional embedding and matched against a vector index.",
    gallery: [],
    technologies: [
      "React",
      "AWS Lambda",
      "Amazon SageMaker",
      "YOLOv8",
      "CLIP",
      "Amazon OpenSearch",
      "Amazon Bedrock",
      "RAG",
    ],
    metrics: [
      { value: "99.5%", label: "mAP@50 muzzle detection" },
      { value: "512-d", label: "biometric embeddings" },
      { value: "<1 s", label: "identity verification" },
      { value: "10", label: "AWS Lambda functions" },
    ],
    highlights: [
      "Offline-capable React platform backed by 10 AWS Lambda functions and 10+ AWS services.",
      "YOLOv8/CLIP-based animal biometric identification with 99.5% mAP@50 muzzle detection.",
      "OpenSearch k-NN vector search over 512-dimensional biometric embeddings for sub-second verification.",
      "Semantically chunked Bedrock RAG pipeline powering a voice-driven GenAI health copilot.",
    ],
    overview:
      "Pashu-Aadhaar gives individual animals a verifiable digital identity using the muzzle — a biometric that, like a fingerprint, is unique per animal. A field app captures an image, a detector localizes the muzzle, an embedding model converts it into a 512-dimensional vector and a k-NN index finds the matching identity in under a second. A Bedrock-powered RAG copilot adds voice-driven health guidance on top of the same platform.",
    problem:
      "Identifying an individual animal reliably — for records, health tracking or verification — needs an identifier that can't be lost or swapped, and a system that works where connectivity is poor.",
    whyItMatters:
      "A biometric identity tied to an animal’s health history makes records trustworthy, and field users need it to work from a phone with intermittent connectivity.",
    solution:
      "Treat the muzzle pattern as a biometric. Detect it with YOLOv8, embed it with CLIP into a 512-d vector, and resolve identity with k-NN search in OpenSearch — all behind a serverless AWS backend, with an offline-capable React client and a RAG copilot for health questions.",
    architecture: {
      caption: "Capture → detect → embed → match, with a parallel GenAI copilot path.",
      stages: [
        {
          label: "Client",
          nodes: [{ label: "React app", detail: "offline-capable capture" }],
        },
        {
          label: "Serverless API",
          nodes: [{ label: "AWS Lambda", detail: "10 functions · 10+ AWS services" }],
        },
        {
          label: "Vision models",
          nodes: [
            { label: "YOLOv8", detail: "muzzle detection · SageMaker" },
            { label: "CLIP", detail: "512-d embedding" },
          ],
        },
        {
          label: "Identity match",
          nodes: [{ label: "OpenSearch k-NN", detail: "vector search · sub-second" }],
        },
      ],
      supporting: [
        { label: "Amazon Bedrock RAG", detail: "semantic chunking → voice health copilot" },
      ],
    },
    implementation: [
      "Muzzle detection model (YOLOv8) hosted for inference on Amazon SageMaker.",
      "CLIP-based encoder producing 512-dimensional biometric embeddings per muzzle crop.",
      "OpenSearch k-NN index used as the identity store for nearest-neighbour verification.",
      "10 AWS Lambda functions orchestrating capture, inference, search and copilot flows.",
      "Bedrock RAG pipeline with semantic chunking feeding a voice-driven assistant.",
    ],
    decisions: [
      {
        title: "Embeddings + vector search instead of a closed-set classifier",
        body: "New animals can be enrolled by inserting a vector — no retraining per animal — and verification becomes a nearest-neighbour lookup.",
      },
      {
        title: "Serverless backend",
        body: "Lambda functions keep the platform pay-per-use and let each capability (inference, search, copilot) scale independently.",
      },
      {
        title: "Offline-capable client",
        body: "The React client is designed to keep working with poor connectivity in the field.",
      },
    ],
    challenges: {
      placeholder:
        "Add 2–3 concrete engineering challenges (e.g. image quality in the field, embedding threshold tuning, cold starts).",
    },
    results: [
      "99.5% mAP@50 for muzzle detection.",
      "Sub-second identity verification over 512-d embeddings.",
      "Voice-driven GenAI health copilot on a semantically chunked RAG pipeline.",
    ],
  },
  {
    slug: "incident-triage",
    order: 2,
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
    order: 3,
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
    slug: "smart-3d-vision",
    order: 4,
    featured: true,
    title: "Smart 3D Vision & EV Charging",
    subtitle: "LiDAR perception and a 6-DOF charging robot",
    summary:
      "3D perception from LiDAR depth maps and 2.5D point clouds — segmentation, dimension estimation and PointNet classification — plus a 6-DOF robotic arm for autonomous EV charging.",
    categories: ["Computer Vision", "Embedded / Robotics", "AI / ML"],
    context: "Inter IIT Tech Meet",
    coverImage: "/images/projects/smart-3d-vision/cover.svg",
    coverAlt:
      "Illustration: a point cloud with segmented objects and bounding boxes beside a robotic arm reaching an EV charging port.",
    gallery: [],
    technologies: ["Python", "LiDAR", "Point clouds", "PointNet", "Robotics"],
    metrics: [
      { value: "90.8%", label: "PointNet 4-class accuracy" },
      { value: "6-DOF", label: "robotic charging arm" },
      { value: "Gold", label: "Inter IIT 11.0 (JLR challenge)" },
    ],
    highlights: [
      "Processed LiDAR depth maps and 2.5D point clouds.",
      "Object segmentation and dimensional estimation from depth data.",
      "Trained PointNet for four-class 3D object classification at 90.8% accuracy.",
      "Developed a 6-DOF robotic arm for autonomous EV charging.",
    ],
    overview:
      "Work from the Inter IIT Tech Meets combining 3D perception and robotics: depth data from a LiDAR sensor is converted to point clouds, objects are segmented and measured, and a PointNet model classifies them. The robotics track built a 6-DOF arm for autonomous EV charging — the Jaguar Land Rover Robotic Arm Charging Challenge at Inter IIT Tech Meet 11.0 won Gold.",
    problem:
      "Machines that handle physical objects need to know what an object is, where it is and how big it is — from raw depth data rather than clean images.",
    whyItMatters:
      "Reliable 3D perception is the foundation for automation tasks like measuring items or guiding a robot arm to a charging port.",
    solution:
      "A depth-to-point-cloud pipeline with segmentation and dimension estimation, a PointNet classifier for object type, and a 6-DOF manipulator for the charging task.",
    architecture: {
      caption: "From depth sensing to 3D understanding to physical action.",
      stages: [
        { label: "Sensing", nodes: [{ label: "LiDAR depth maps" }] },
        { label: "Geometry", nodes: [{ label: "2.5D point cloud" }] },
        {
          label: "Perception",
          nodes: [
            { label: "Segmentation", detail: "per-object clusters" },
            { label: "Dimension estimation" },
          ],
        },
        { label: "Classification", nodes: [{ label: "PointNet", detail: "4 classes · 90.8%" }] },
      ],
      supporting: [{ label: "6-DOF robotic arm", detail: "autonomous EV charging" }],
    },
    implementation: {
      placeholder:
        "Add implementation details (sensor, segmentation method, arm control approach) and team context.",
    },
    decisions: {
      placeholder: "Add 2–3 engineering decisions (e.g. why PointNet, how dimensions were estimated).",
    },
    challenges: {
      placeholder: "Add concrete challenges (noise in depth data, alignment with the charging port, etc.).",
    },
    results: [
      "90.8% accuracy for four-class 3D object classification with PointNet.",
      "Gold Medal — Jaguar Land Rover Robotic Arm Charging Challenge, Inter IIT Tech Meet 11.0.",
    ],
  },
  {
    slug: "edge-ai-clinical",
    order: 5,
    featured: true,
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
    order: 6,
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
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
export const featuredProjects = sortedProjects.filter((p) => p.featured);
