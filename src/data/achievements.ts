import type { Award, Leadership } from "@/types";

export const awards: Award[] = [
  {
    tier: "gold",
    event: "Inter IIT Tech Meet 11.0",
    title: "Jaguar Land Rover Robotic Arm Charging Challenge",
    description: "Autonomous EV charging with a 6-DOF robotic arm.",
  },
  {
    tier: "silver",
    event: "Inter IIT Tech Meet 10.0",
    title: "Silicon Labs Social Entrepreneurship Challenge",
  },
  {
    tier: "bronze",
    event: "Inter IIT Tech Meet 11.0",
    title: "GrowSimplee problem statement",
  },
];

export const leadership: Leadership[] = [
  {
    role: "Team Head",
    organization: "Team Humanoid, IIT Kanpur",
    years: "2021 – 2023",
    points: [
      "Led the AI and Electronics subsystem.",
      "Managed engineering activities and a multi-tier team.",
      "Worked on computer vision, RGB-D data, gesture recognition, object tracking and humanoid robotics.",
      "Contributed to 21-DOF biped modeling and motion generation.",
      "Managed the team budget and secured sponsorship support.",
    ],
    focus: ["Computer vision", "RGB-D", "Gesture recognition", "Object tracking", "21-DOF biped"],
  },
];
