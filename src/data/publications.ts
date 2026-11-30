import type { Publication } from "@/types";

/**
 * Verified against the arXiv record (arXiv:2601.03890) and the Crossref DOI
 * 10.1063/5.0321353 (Physics of Fluids, AIP Publishing).
 */
export const publications: Publication[] = [
  {
    title: "Clustering dynamics of SiO₂–Pt active Janus colloids",
    journal: "Physics of Fluids",
    publisher: "AIP Publishing",
    authors: [
      "Harishwar Raman",
      "Aniket Shivhare",
      "Amit Kumar",
      "Madhav Penukonda",
      "Pawan Kumar",
      "Karnika Singh",
      "Akash Choudhary",
      "Rahul Mangal",
    ],
    highlightAuthor: "Madhav Penukonda",
    date: "Preprint: January 2026",
    doi: "10.1063/5.0321353",
    paperUrl: "https://doi.org/10.1063/5.0321353",
    preprintUrl: "https://arxiv.org/abs/2601.03890",
    pdfUrl: "https://arxiv.org/pdf/2601.03890",
    abstract:
      "An experimental study of clusters of up to nine chemically active SiO₂–Pt Janus colloids in a regime where clusters continuously form, dissolve and merge as swimmer density rises. The clusters move along circular paths, and their translational and rotational motion can be predicted from the orientations of the particles that make them up. Small clusters form mainly through chemical interactions, while larger ones form mainly through steric effects — a transition linked to a motility mismatch between incoming particles and clusters and to greater exposed platinum surface.",
    contribution: [
      "Built an automated, LoG-filtered OpenCV pipeline for particle detection and trajectory analysis.",
      "Analysed dense particle trajectories directly from raw video.",
      "Wrote custom Python analytics for mean-squared displacement (MSD) and velocity autocorrelation (VACF).",
    ],
    keywords: ["Active matter", "Janus colloids", "Computer vision", "Trajectory analysis"],
  },
];
