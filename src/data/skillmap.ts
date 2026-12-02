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
  icon: "vision" | "cloud" | "agent" | "chart" | "robot";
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
    id: "backend-cloud",
    icon: "cloud",
    title: "Backend, Cloud & Data Platforms",
    summary:
      "Serverless and containerised services, APIs, vector search and data pipelines that put models into production.",
    tier: "primary",
    projects: ["pashu-aadhaar", "gic-financial-intelligence", "incident-triage", "stmtforge", "fifa-dashboard"],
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
    projects: ["incident-triage", "pashu-aadhaar", "stmtforge"],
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
    id: "robotics-automotive",
    icon: "robot",
    title: "Robotics & Automotive Systems",
    summary:
      "Hands-on work on robots, sensors and vehicle software — the systems context behind the AI work.",
    tier: "supporting",
    projects: ["revac", "humanoid-vision", "brahma", "meshmerize"],
    roles: ["jaguar-land-rover"],
    tools: ["ROS", "Arduino / ESP32", "Inverse kinematics", "FreeRTOS", "Automotive Ethernet"],
  },
];
