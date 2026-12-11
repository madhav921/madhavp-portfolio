import type { SkillGroup } from "@/types";

/**
 * Skills grouped by how they are used, reassessed against the evidence in
 * projects.ts and experience.ts.
 *
 * `depth: "core"`    — used repeatedly across projects or in professional work.
 * `depth: "working"` — hands-on experience in at least one project or role.
 * No percentage meters on purpose. Groups are ordered by strength; the last
 * group is supporting context rather than a headline skill.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Applied AI & Computer Vision",
    description: "Training, evaluating and deploying vision and ML models.",
    items: [
      { name: "PyTorch", icon: "siPytorch", depth: "core" },
      { name: "YOLOv5 / v8", depth: "core" },
      { name: "OpenCV", icon: "siOpencv", depth: "core" },
      { name: "ONNX", icon: "siOnnx", depth: "core" },
      { name: "CLIP / embeddings", depth: "core" },
      { name: "Scikit-learn", icon: "siScikitlearn", depth: "core" },
      { name: "XGBoost", depth: "core" },
      { name: "CNNs (ResNet, Inception)", depth: "working" },
      { name: "PointNet / 3D vision", depth: "working" },
      { name: "TensorFlow", icon: "siTensorflow", depth: "working" },
      { name: "Hugging Face", icon: "siHuggingface", depth: "working" },
    ],
  },
  {
    title: "Agentic AI & LLM Systems",
    description: "LLM applications that retrieve, plan, call tools and act.",
    items: [
      { name: "MCP", depth: "core" },
      { name: "Multi-agent orchestration", depth: "core" },
      { name: "Tool calling", depth: "core" },
      { name: "RAG pipelines", depth: "core" },
      { name: "Prompt & LLM routing", depth: "core" },
      { name: "Amazon Bedrock", depth: "working" },
      { name: "Local LLMs (Ollama)", icon: "siOllama", depth: "working" },
      { name: "VLMs (Qwen-VL)", depth: "working" },
    ],
  },
  {
    title: "Embedded Systems",
    description: "MCU bring-up and RTOS work on automotive platforms at JLR.",
    items: [
      { name: "NXP S32K / S32N", depth: "core" },
      { name: "ARM Cortex-R52", icon: "siArm", depth: "core" },
      { name: "FreeRTOS", depth: "core" },
      { name: "MCU bring-up", depth: "core" },
      { name: "EB AUTOSAR (Ethernet stack)", depth: "working" },
      { name: "SPI / GPIO / ADC / UART", depth: "working" },
    ],
  },
  {
    title: "Automotive Networking",
    description: "In-vehicle Ethernet across vendors and ECU teams.",
    items: [
      { name: "Automotive Ethernet", depth: "core" },
      { name: "gPTP", depth: "core" },
      { name: "IEEE 1722 AVTP", depth: "core" },
      { name: "VLAN / QoS / PCP", depth: "core" },
      { name: "IP / MAC configuration", depth: "working" },
      { name: "Broadcom switch SDKs", depth: "working" },
      { name: "Wireshark", icon: "siWireshark", depth: "working" },
    ],
  },
  {
    title: "Debug & Automation",
    description: "Validation tooling, from the bench to the pipeline.",
    items: [
      { name: "Python test automation", depth: "core" },
      { name: "Scapy", depth: "core" },
      { name: "CI/CD validation", depth: "core" },
      { name: "Git", icon: "siGit", depth: "core" },
      { name: "Oscilloscope", depth: "working" },
      { name: "Digital multimeter", depth: "working" },
    ],
  },
  {
    title: "Backend & APIs",
    description: "Services and data stores that put models into production.",
    items: [
      { name: "FastAPI", icon: "siFastapi", depth: "core" },
      { name: "REST APIs", depth: "core" },
      { name: "OpenSearch (vector search)", depth: "core" },
      { name: "NestJS", icon: "siNestjs", depth: "working" },
      { name: "Flask", icon: "siFlask", depth: "working" },
      { name: "WebSockets", icon: "siSocketdotio", depth: "working" },
      { name: "MQTT", icon: "siMqtt", depth: "working" },
      { name: "PostgreSQL", icon: "siPostgresql", depth: "working" },
      { name: "SQLite", icon: "siSqlite", depth: "working" },
      { name: "DynamoDB", depth: "working" },
      { name: "Redis", icon: "siRedis", depth: "working" },
    ],
  },
  {
    title: "Cloud & DevOps",
    description: "Provisioning, packaging and delivery.",
    items: [
      { name: "AWS (Lambda, SageMaker, API Gateway)", depth: "core" },
      { name: "Docker", icon: "siDocker", depth: "core" },
      { name: "CI/CD", depth: "core" },
      { name: "Terraform", icon: "siTerraform", depth: "working" },
      { name: "GitHub Actions", icon: "siGithubactions", depth: "working" },
      { name: "Vercel", icon: "siVercel", depth: "working" },
    ],
  },
  {
    title: "Data, Forecasting & Analytics",
    description: "Pipelines, time-series models and decision dashboards.",
    items: [
      { name: "Pandas", icon: "siPandas", depth: "core" },
      { name: "NumPy", icon: "siNumpy", depth: "core" },
      { name: "Time-series (SARIMAX, ARIMA)", depth: "core" },
      { name: "Streamlit", icon: "siStreamlit", depth: "core" },
      { name: "Monte Carlo simulation", depth: "working" },
      { name: "SHAP / explainability", depth: "working" },
      { name: "Polars", icon: "siPolars", depth: "working" },
      { name: "Plotly", icon: "siPlotly", depth: "working" },
      { name: "D3.js", icon: "siD3", depth: "working" },
    ],
  },
  {
    title: "Programming Languages",
    description: "Python and C/C++ day to day; the rest as the system needs.",
    items: [
      { name: "Python", icon: "siPython", depth: "core" },
      { name: "SQL", depth: "working" },
      { name: "TypeScript", icon: "siTypescript", depth: "working" },
      { name: "JavaScript", icon: "siJavascript", depth: "working" },
      { name: "C/C++", icon: "siCplusplus", depth: "core" },
      { name: "Bash", icon: "siGnubash", depth: "working" },
      { name: "MATLAB", depth: "working" },
    ],
  },
  {
    title: "Robotics (supporting)",
    description: "Systems context from Inter IIT, Team Humanoid and RubiBot.",
    items: [
      { name: "ROS", icon: "siRos", depth: "working" },
      { name: "Arduino / ESP32", icon: "siArduino", depth: "working" },
      { name: "Inverse kinematics", depth: "working" },
      { name: "Dynamixel servos", depth: "working" },
      { name: "Stepper motors & drivers", depth: "working" },
      { name: "Fusion 360", depth: "working" },
    ],
  },
];
