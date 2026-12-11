import type { Award, Leadership } from "@/types";

export const awards: Award[] = [
  {
    tier: "gold",
    event: "Inter IIT Tech Meet 11.0",
    title: "Jaguar Land Rover Robotic Arm Charging Challenge",
    description: "REVAC — a 6-DOF arm that detects the charging port with computer vision and plugs in autonomously.",
    projectSlug: "revac",
  },
  {
    tier: "silver",
    event: "Inter IIT Tech Meet 10.0",
    title: "Silicon Labs Social Entrepreneurship Challenge",
    description: "BRAHMA — a low-cost wearable that monitors patient vitals and alerts doctors early.",
    projectSlug: "brahma",
  },
  {
    tier: "bronze",
    event: "Inter IIT Tech Meet 11.0",
    title: "GrowSimplee problem statement",
    description: "Depth-based volume estimation — object height, cross-section and volume from a single depth camera.",
    projectSlug: "depth-volume-estimation",
  },
];

export const leadership: Leadership[] = [
  {
    role: "Team Head",
    projectSlug: "humanoid-vision",
    organization: "Team Humanoid, IIT Kanpur",
    years: "2021 – 2023",
    points: [
      "Led the AI and Electronics subsystem.",
      "Managed engineering activities and a multi-tier team.",
      "Worked on computer vision, RGB-D data, gesture recognition, object tracking and humanoid robotics.",
      "Contributed to 21-DOF biped modeling and motion generation.",
      "Managed an INR 10 lakh budget; secured INR 3 lakh funding from Noccarc Robotics and industry support from Ansys.",
    ],
    focus: ["Computer vision", "RGB-D", "Gesture recognition", "Object tracking", "21-DOF biped"],
  },
  {
    role: "Secretary & Project Mentor",
    projectSlug: "rubibot",
    organization: "RubiBot — Speedcubing Club × Robotics Club, IIT Kanpur",
    years: "2021 – 2022",
    points: [
      "Mentored 20 members building an autonomous cube-solving robot with six stepper motors and OpenCV cube detection.",
      "Co-mentored a summer project to build a robot that solves a 3×3×3 Rubik’s cube using the CFOP (Fridrich) method.",
      "Planned a six-week curriculum: cubing algorithms, Arduino programming, Fusion 360 CAD, and hardware–software integration.",
      "Guided mentees from algorithm selection through CAD, bot assembly, testing on scrambles and Bluetooth data sharing to an app.",
    ],
    focus: ["Arduino", "Fusion 360", "CFOP algorithms", "Mentoring"],
  },
  {
    role: "Team Lead",
    organization: "Inter IIT Tech Meet 10.0 & 11.0 — IIT Kanpur",
    years: "2022 – 2023",
    points: [
      "Led a 10+ member team to Gold, Silver and Bronze finishes across multiple Inter IIT Tech Meet challenges.",
      "Gold: Jaguar Land Rover robotic charging (REVAC). Silver: Silicon Labs Social Entrepreneurship (BRAHMA). Bronze: GrowSimplee.",
    ],
    focus: ["Team leadership", "Robotics", "Computer vision", "IoT"],
  },
];
