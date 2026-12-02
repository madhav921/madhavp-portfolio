import type { Experience } from "@/types";

/**
 * Professional timeline — sourced from the latest resume (as provided in the
 * portfolio brief). Ordered newest first.
 *
 * Logos: drop an official logo file into /public/images/companies/ and set
 * `companyLogo`. Until then a clean wordmark is rendered.
 */
export const experience: Experience[] = [
  {
    slug: "jaguar-land-rover",
    company: "Jaguar Land Rover",
    shortName: "JLR",
    companyWebsite: "https://www.jlr.com/",
    designation: "Software Engineer (SDE-2)",
    startDate: "2024-07",
    location: "Bengaluru, India",
    type: "Full-time",
    primary: true,
    summary:
      "Software engineer working across applied AI, vehicle platform software and in-vehicle networking — from edge AI pipelines and digital twins to RTOS scheduling and automotive Ethernet bring-up.",
    achievementGroups: [
      {
        title: "AI / ML Engineering",
        items: [
          "Architected a Terraform-deployed AWS EC2 Digital Twin, streaming MQTT telemetry to VLMs for live predictive diagnostics.",
          "Edge-deployed a multimodal AI pipeline (YOLOv8, Qwen-VL, ONNX) on 10 Hz telemetry for real-time hazard scoring.",
          "Built a 12-commodity XGBoost-SARIMAX forecasting ensemble achieving 7% MAPE.",
          "Built a financial AI intelligence platform — 10K-path Monte Carlo EBIT VaR, WebSockets, SHAP/LLM narratives, Docker — accelerating planning by 40%.",
        ],
      },
      {
        title: "Platform & Systems Development",
        items: [
          "Optimized FreeRTOS scheduling and FSS on Cortex-M/R MCUs.",
          "Restructured four RAM cohorts to increase Code RAM by 350%.",
          "Built a CI/CD diagnostic suite with JSON workflows, boot tracing and 1 ms Scapy Layer-2 packet injection.",
          "Accelerated bring-up by 40%.",
        ],
      },
      {
        title: "Networking & Protocols",
        items: [
          "Led vehicle Ethernet bring-up across 3+ vendors.",
          "Configured IP/MAC, VLAN filtering and gPTP synchronization for 6+ ECU teams.",
          "Designed IEEE 1722 AVTP QoS using Credit-Based Shaper, PCP mapping and priority scheduling.",
        ],
      },
    ],
    technologies: [
      "Python",
      "C/C++",
      "AWS",
      "Terraform",
      "MQTT",
      "YOLOv8",
      "Qwen-VL",
      "ONNX",
      "XGBoost",
      "SARIMAX",
      "SHAP",
      "WebSockets",
      "Docker",
      "FreeRTOS",
      "Cortex-M/R",
      "Scapy",
      "Automotive Ethernet",
      "gPTP",
      "IEEE 1722 AVTP",
    ],
    links: [
      { label: "Financial intelligence platform — public version (GitHub)", href: "https://github.com/madhav921/GIC_Financial_Intelligence" },
      { label: "GIC case study", href: "/projects/gic-financial-intelligence" },
    ],
  },
  {
    slug: "brilliant-mode",
    company: "Brilliant Mode",
    shortName: "BM",
    designation: "AI Software Engineer Intern",
    startDate: "2023-12",
    endDate: "2024-02",
    type: "Internship",
    summary:
      "Built generative-AI services and content pipelines for SEO and multimodal content generation.",
    achievementGroups: [
      {
        title: "Generative AI Engineering",
        items: [
          "Orchestrated asynchronous NestJS microservices integrating GPT-4 and LLaMA for GenAI SEO content workflows.",
          "Built multimodal generative AI pipelines using ReplicateAI and Stable Diffusion.",
          "Optimized API routing and LLM prompts, improving real-time client response by 40%.",
        ],
      },
    ],
    technologies: ["NestJS", "TypeScript", "GPT-4", "LLaMA", "ReplicateAI", "Stable Diffusion"],
  },
  {
    slug: "dr-reddys",
    company: "Dr. Reddy’s Laboratories",
    shortName: "DRL",
    companyWebsite: "https://www.drreddys.com/",
    designation: "DPEx (Data Science) Intern",
    startDate: "2023-05",
    endDate: "2023-07",
    type: "Internship",
    summary:
      "Healthcare machine learning on EEG signals — seizure detection and short-horizon seizure forecasting.",
    achievementGroups: [
      {
        title: "Healthcare ML",
        items: [
          "Developed CNN-VAE and XGBoost ensembles for EEG seizure detection with 91% detection accuracy.",
          "Reduced clinical false alarms by 25%.",
          "Developed MNE/Fourier time-series pipelines, improving predictive F1-scores by 18%.",
          "Deployed ARIMA forecasting models with under 200 ms latency for seizure prediction.",
        ],
      },
    ],
    technologies: ["Python", "CNN-VAE", "XGBoost", "MNE", "Fourier analysis", "ARIMA"],
    links: [
      { label: "Epilepsy prediction notebooks (GitHub, public EEG datasets)", href: "https://github.com/madhav921/epilepsy_prediction" },
    ],
  },
  {
    slug: "frinks-ai",
    company: "Frinks Digital Technologies (FrinksAI)",
    shortName: "FAI",
    companyWebsite: "https://frinks.ai/",
    designation: "Computer Vision Research Intern",
    startDate: "2022-12",
    endDate: "2023-04",
    type: "Internship",
    summary:
      "Industrial computer vision with the co-founders — detection, segmentation and precise dimensioning, plus the annotation pipelines that feed them.",
    achievementGroups: [
      {
        title: "Detection & segmentation",
        items: [
          "Worked directly with the co-founders, evaluating YOLOv5 and YOLOv8 across several inspection tasks.",
          "Used YOLO for anomaly detection and instance segmentation, reaching 97% accuracy.",
          "Worked with multi-head deep learning models for several classification tasks at once.",
          "Reached 0–1 pixel dimensioning accuracy using classical image processing.",
        ],
      },
      {
        title: "Data pipelines",
        items: [
          "Built an annotation pipeline converting binary masks into COCO and YOLO formats.",
          "Implemented and tuned end-to-end annotation and augmentation pipelines with Roboflow.",
        ],
      },
    ],
    technologies: ["Python", "YOLOv5", "YOLOv8", "OpenCV", "PyTorch", "Roboflow", "COCO"],
    links: [
      { label: "FrinksAI internship repo (GitHub)", href: "https://github.com/madhav921/FrinksAI_CV_Intern" },
    ],
  },
];

export function formatMonth(ym?: string): string {
  if (!ym) return "Present";
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatRange(start: string, end?: string): string {
  return `${formatMonth(start)} — ${formatMonth(end)}`;
}
