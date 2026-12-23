/**
 * Evidence-based skill map shown on the homepage.
 *
 * Each area lists the projects and roles where it was actually used, so the
 * counts on the page are derived from the work itself — not self-rated
 * proficiency. `tier: "supporting"` areas are shown, but de-emphasised.
 */
export interface SkillArea {
  id: string;
  title: string;
  summary: string;
  tier: "primary" | "supporting";
  /** lucide icon key, resolved in the client component */
  icon: "vision" | "cloud" | "agent" | "chart" | "chip" | "robot";
  /** Project slugs from projects.ts */
  projects: string[];
  /** Experience slugs from experience.ts */
  roles: string[];
  tools: string[];
}

export const skillMap: SkillArea[] = [
  {
    id: "applied-ai",
    icon: "vision",
    title: "Applied AI & Computer Vision",
    summary:
      "Detection, embeddings, 3D perception and classical ML — taken from training through to edge and browser deployment.",
    tier: "primary",
    projects: ["pashu-aadhaar", "revac", "humanoid-vision", "edge-ai-clinical", "active-colloid-tracking"],
    roles: ["jaguar-land-rover", "frinks-ai", "dr-reddys"],
    tools: ["PyTorch", "YOLOv5/v8", "OpenCV", "CLIP embeddings", "ONNX", "Roboflow", "scikit-learn", "XGBoost"],
  },
  {
    id: "embedded-networking",
    icon: "chip",
    title: "Embedded Systems & Vehicle Networking",
    summary:
      "MCU bring-up and FreeRTOS on automotive silicon, in-vehicle Ethernet and AVTP across ECU teams, and the validation tooling around them.",
    tier: "primary",
    projects: ["revac", "brahma"],
    roles: ["jaguar-land-rover"],
    tools: ["NXP S32K/S32N", "Cortex-R52", "FreeRTOS", "EB AUTOSAR", "Automotive Ethernet", "gPTP / AVTP", "Scapy", "Oscilloscope"],
  },
  {
    id: "backend-cloud",
    icon: "cloud",
    title: "Backend, Cloud & Data Platforms",
    summary:
      "Serverless and containerised services, APIs, vector search and data pipelines that put models into production.",
    tier: "primary",
    projects: ["nexus", "pashu-aadhaar", "gic-financial-intelligence", "incident-triage", "stmtforge", "fifa-dashboard"],
    roles: ["jaguar-land-rover", "brilliant-mode"],
    tools: ["AWS (Lambda, SageMaker, OpenSearch)", "FastAPI", "NestJS", "Docker", "Terraform", "Streamlit", "SQL"],
  },
  {
    id: "agentic",
    icon: "agent",
    title: "Agentic AI & LLM Systems",
    summary:
      "Multi-agent workflows with tool use, RAG copilots, local LLMs and VLM-driven diagnostics.",
    tier: "primary",
    projects: ["nexus", "incident-triage", "pashu-aadhaar", "stmtforge"],
    roles: ["jaguar-land-rover", "brilliant-mode"],
    tools: ["MCP", "Multi-agent orchestration", "RAG", "Amazon Bedrock", "Ollama", "GPT-4 / LLaMA", "Qwen-VL"],
  },
  {
    id: "forecasting",
    icon: "chart",
    title: "Forecasting & Decision Analytics",
    summary:
      "Time-series forecasting, Monte Carlo risk and explainable, interactive analytics for decision-makers.",
    tier: "primary",
    projects: ["gic-financial-intelligence", "fifa-dashboard"],
    roles: ["jaguar-land-rover", "dr-reddys"],
    tools: ["XGBoost", "SARIMAX / ARIMA", "Monte Carlo", "SHAP", "Pandas / Polars", "Plotly", "D3.js"],
  },
  {
    id: "robotics",
    icon: "robot",
    title: "Robotics",
    summary:
      "Robots built for competitions and clubs — arms, a biped and autonomous bots — combining perception, control and hardware.",
    tier: "supporting",
    projects: ["revac", "humanoid-vision", "rubibot", "meshmerize"],
    roles: [],
    tools: ["ROS", "Arduino / ESP32", "Inverse kinematics", "Dynamixel", "Stepper drivers", "Fusion 360"],
  },
];
