import type { SkillGroup } from "@/types";

/**
 * Skills grouped by how they are used. `depth: "core"` marks tools that appear in
 * professional work on the resume; everything else is "working" knowledge. No percentage meters on purpose.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    description: "Day-to-day languages across ML, backend and firmware work.",
    items: [
      { name: "Python", icon: "siPython", depth: "core" },
      { name: "C/C++", icon: "siCplusplus", depth: "core" },
      { name: "SQL", depth: "working" },
      { name: "TypeScript", icon: "siTypescript", depth: "working" },
      { name: "Bash", icon: "siGnubash", depth: "working" },
      { name: "MATLAB", depth: "working" },
    ],
  },
  {
    title: "AI / Machine Learning",
    description: "Model development, computer vision and deployment.",
    items: [
      { name: "PyTorch", icon: "siPytorch", depth: "working" },
      { name: "TensorFlow", icon: "siTensorflow", depth: "working" },
      { name: "OpenCV", icon: "siOpencv", depth: "core" },
      { name: "Scikit-learn", icon: "siScikitlearn", depth: "working" },
      { name: "Hugging Face", icon: "siHuggingface", depth: "working" },
      { name: "ONNX", icon: "siOnnx", depth: "core" },
      { name: "Computer Vision", depth: "core" },
      { name: "Deep Learning", depth: "core" },
      { name: "RAG", depth: "working" },
    ],
  },
  {
    title: "Agentic AI",
    description: "LLM systems that plan, call tools and act.",
    items: [
      { name: "MCP", depth: "core" },
      { name: "LLM orchestration", depth: "core" },
      { name: "Multi-agent systems", depth: "core" },
      { name: "Tool calling", depth: "core" },
      { name: "Retrieval pipelines", depth: "working" },
    ],
  },
  {
    title: "Backend / Systems",
    description: "Services, real-time APIs and data stores.",
    items: [
      { name: "FastAPI", icon: "siFastapi", depth: "working" },
      { name: "NestJS", icon: "siNestjs", depth: "core" },
      { name: "WebSockets", icon: "siSocketdotio", depth: "core" },
      { name: "PostgreSQL", icon: "siPostgresql", depth: "working" },
      { name: "Redis", icon: "siRedis", depth: "working" },
      { name: "Qdrant", icon: "siQdrant", depth: "working" },
    ],
  },
  {
    title: "Cloud / Infrastructure",
    description: "Provisioning, packaging and delivery.",
    items: [
      { name: "AWS", depth: "core" },
      { name: "Docker", icon: "siDocker", depth: "core" },
      { name: "Terraform", icon: "siTerraform", depth: "core" },
      { name: "CI/CD", depth: "core" },
      { name: "GitHub Actions", icon: "siGithubactions", depth: "working" },
    ],
  },
  {
    title: "Embedded & Automotive",
    description: "RTOS, microcontrollers and in-vehicle networking.",
    items: [
      { name: "FreeRTOS", depth: "core" },
      { name: "Cortex-M/R MCUs", icon: "siArm", depth: "core" },
      { name: "Automotive Ethernet", depth: "core" },
      { name: "gPTP", depth: "core" },
      { name: "IEEE 1722 AVTP", depth: "core" },
      { name: "VLAN / QoS", depth: "core" },
      { name: "Scapy", depth: "core" },
      { name: "MQTT", icon: "siMqtt", depth: "core" },
    ],
  },
];
