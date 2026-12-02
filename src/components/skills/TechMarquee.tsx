import { TechIcon } from "@/components/ui/tech-icon";

const rowA = [
  ["Python", "siPython"],
  ["PyTorch", "siPytorch"],
  ["OpenCV", "siOpencv"],
  ["ONNX", "siOnnx"],
  ["scikit-learn", "siScikitlearn"],
  ["Hugging Face", "siHuggingface"],
  ["Ollama", "siOllama"],
  ["TensorFlow", "siTensorflow"],
  ["Pandas", "siPandas"],
  ["NumPy", "siNumpy"],
  ["Streamlit", "siStreamlit"],
  ["Plotly", "siPlotly"],
];
const rowB = [
  ["FastAPI", "siFastapi"],
  ["NestJS", "siNestjs"],
  ["Docker", "siDocker"],
  ["Terraform", "siTerraform"],
  ["GitHub Actions", "siGithubactions"],
  ["PostgreSQL", "siPostgresql"],
  ["Redis", "siRedis"],
  ["TypeScript", "siTypescript"],
  ["D3.js", "siD3"],
  ["Flask", "siFlask"],
  ["ROS", "siRos"],
  ["Vercel", "siVercel"],
];

function Row({ items, reverse }: { items: string[][]; reverse?: boolean }) {
  const pill = (name: string, icon: string, hidden?: boolean) => (
    <li
      key={`${name}${hidden ? "-dup" : ""}`}
      aria-hidden={hidden || undefined}
      className="marquee-pill inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.02] px-3.5 py-2 text-sm text-fg-muted"
    >
      <TechIcon name={icon} className="h-4 w-4" />
      {name}
    </li>
  );
  return (
    <div className="marquee">
      <ul className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        {items.map(([n, i]) => pill(n, i))}
        {items.map(([n, i]) => pill(n, i, true))}
      </ul>
    </div>
  );
}

/** Two counter-scrolling rows of tools — pure CSS, pauses on hover. */
export function TechMarquee() {
  return (
    <div className="grid gap-3" aria-label="Tools I use">
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
