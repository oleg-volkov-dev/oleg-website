import type { ImageMetadata } from "astro";
import driftwatchDashboard from "../../images/projects/driftwatch-dashboard.png";
import canaryvisionDashboard from "../../images/projects/canaryvision-dashboard.png";
import snitchilibriumDashboard from "../../images/projects/snitchilibrium/dashboard.png";
import { snitchilibriumArtwork } from "./snitchilibrium-artwork";

export type Project = {
  slug: string;
  name: string;
  category: string;
  question: string;
  description: string;
  repo: string;
  logo: string;
  logoAlt: string;
  accent: string;
  tools: string[];
  headline: string;
  introduction: string;
  artwork?: typeof snitchilibriumArtwork;
  workflowTitle?: string;
  scenariosTitle?: string;
  scenarioLabel?: string;
  footer?: string;
  workflow: { title: string; description: string }[];
  decisions: { title: string; description: string }[];
  scenarios: { name: string; description: string; outcome: string }[];
  scenarioNote: string;
  screenshot: ImageMetadata;
  screenshotAlt: string;
  screenshotCaption: string;
  limits: string;
  prerequisites: string;
  commands: string;
  localAddress: string;
  guides: { label: string; path: string }[];
};

// Portfolio copy is curated from each repository's README and linked guides.
// Keep project assets local so the published portfolio is self-contained.
export const projects: Project[] = [
  {
    slug: "driftwatch",
    name: "DriftWatch",
    category: "MLOps · Monitoring & model release",
    question: "When should a new model replace the one in production?",
    description: "A local ML pipeline monitors synthetic payment data for drift and compares candidate models against the current model on the same held-out data.",
    repo: "https://github.com/oleg-volkov-dev/DriftWatch",
    logo: "/projects/driftwatch.svg",
    logoAlt: "DriftWatch owl",
    accent: "#bda3ff",
    tools: ["Python", "MLflow", "Evidently", "FastAPI", "Docker Compose", "Prometheus", "Grafana"],
    headline: "Detect drift. Earn the release.",
    introduction: "Data changes. Retraining is easy to trigger; deciding whether the replacement is actually better is the interesting part. DriftWatch connects monitoring, candidate training, evaluation, and model serving in a local demo built around synthetic card payments. A release policy decides whether to keep the baseline or promote the candidate.",
    workflow: [
      { title: "Generate", description: "Create reference and current payment data with controlled changes in features and fraud behavior." },
      { title: "Monitor", description: "Evidently checks seven inputs for drift. Labeled data also supports outcome and model-quality checks." },
      { title: "Evaluate", description: "Sentinel and Planner apply a YAML policy. Medium or high incidents trigger candidate training when labels are sufficient." },
      { title: "Release", description: "Compare both models on the same current holdout. Promote only after the gates pass, then reload the API from MLflow." },
    ],
    decisions: [
      { title: "A fair model comparison", description: "Training data is split into 60% fitting, 20% threshold selection, and 20% release evaluation. The candidate and incumbent see the same final holdout, keeping the release decision separate from fitting." },
      { title: "Evidence before promotion", description: "The candidate needs at least 2% relative improvement in Brier score, a measure of probability error. Absolute AUC and average-precision gates, regression limits, and minimum class counts must also pass. Missing evidence or a changed Production version blocks promotion." },
      { title: "An observable decision", description: "The dashboard exposes service health, the API’s loaded model, pipeline progress, and release explanations. MLflow stores runs and models; Prometheus and Grafana surface API and monitoring metrics." },
    ],
    scenarios: [
      { name: "Feature drift", description: "Higher payment amounts, distances, and merchant risk; the underlying fraud rule stays fixed.", outcome: "Keep baseline" },
      { name: "Black Friday", description: "Larger evening payments and a changed fraud rule test whether retraining earns a release.", outcome: "Keep baseline" },
      { name: "Card testing", description: "Small payments with repeated attempts in about 1% of rows introduce a pattern the candidate can learn.", outcome: "Promote candidate" },
    ],
    scenarioNote: "Expected decisions with the supplied configurations and dependencies. Each full demo starts with a freshly promoted baseline; changing a configuration can change the result.",
    screenshot: driftwatchDashboard,
    screenshotAlt: "DriftWatch dashboard showing service health, a payment prediction form, and a completed card-testing run that promoted the candidate.",
    screenshotCaption: "The local dashboard brings service status, predictions, and the release decision into one view.",
    limits: "This is a local simulation, not a validated fraud-detection system. Probabilities describe synthetic data. The workflow runs when invoked, with ordinary Python components and a YAML policy; there is no background retraining loop or LLM dependency. Release tolerances are demo rules, not statistical significance tests.",
    prerequisites: "Docker with Compose, Make, and Python 3.11. Run from the cloned repository; the documented make up shortcut opens the dashboard on macOS. See Operations for other setups.",
    commands: "make up\nmake demo-drift-feature",
    localAddress: "localhost:8765",
    guides: [
      { label: "Operations & setup", path: "docs/OPERATIONS.md" },
      { label: "Model & release policy", path: "docs/MODEL.md" },
      { label: "Tests & development", path: "docs/DEVELOPMENT.md" },
    ],
  },
  {
    slug: "canaryvision",
    name: "CanaryVision",
    category: "Computer vision · Canary deployment",
    question: "Would a rollout catch an image classifier with the wrong labels?",
    description: "A FastAPI service rolls out MobileNetV3 in stages. A deliberately broken label map demonstrates how a failed model check triggers rollback.",
    repo: "https://github.com/oleg-volkov-dev/canary-vision",
    logo: "/projects/canaryvision.svg",
    logoAlt: "CanaryVision bird",
    accent: "#f4dc48",
    tools: ["Python", "PyTorch", "FastAPI", "MobileNetV3", "Docker", "GitHub Actions"],
    headline: "Small rollout. Visible decisions.",
    introduction: "A model can load successfully and still return the wrong labels. CanaryVision makes that failure tangible: classify images with a CPU inference service, introduce a candidate, and watch fixed evaluation gates either advance the rollout or restore the stable model.",
    workflow: [
      { title: "Classify", description: "Upload an image for the top three labels, scores, model version, and inference time." },
      { title: "Introduce", description: "Choose a reliable preset, a deliberately broken release, or compatible MobileNetV3 Small weights." },
      { title: "Check", description: "Move through 10%, 50%, and 100% candidate traffic. Each stage checks a fixed labeled dataset." },
      { title: "Decide", description: "Passing candidates become stable. A failed gate automatically restores traffic to the previous stable model." },
    ],
    decisions: [
      { title: "A realistic packaging failure", description: "Both presets use the same verified weights. The broken release shifts ImageNet labels by one position, showing how a packaging defect can break predictions without breaking model loading." },
      { title: "Rollouts owned by the server", description: "Automatic checks continue when the browser closes. The interface displays traffic, stages, and evaluation results, with a manual rollback control between checks." },
      { title: "Reproducible local inference", description: "Dependencies, container base images, and model weights are pinned. After the initial build downloads dependencies and weights, the container runs without external network access and uses a non-root user." },
    ],
    scenarios: [
      { name: "Reliable release", description: "Preserve baseline behavior and pass all three traffic stages before becoming the stable model.", outcome: "Promote candidate" },
      { name: "Broken labels", description: "Shift the label map by one position. The first evaluation gate detects the defect and restores stable traffic.", outcome: "Automatic rollback" },
      { name: "Load your own", description: "Upload a compatible MobileNetV3 Small state dict. Validate its architecture and tensors before starting the gated rollout.", outcome: "Evaluate candidate" },
    ],
    scenarioNote: "The gate requires at least 75% top-1 and top-3 accuracy on four fixed samples. This is a regression smoke test, not a representative accuracy benchmark.",
    screenshot: canaryvisionDashboard,
    screenshotAlt: "CanaryVision image classification interface with an uploaded image and ranked ImageNet predictions.",
    screenshotCaption: "The Playground shows image predictions; a separate Canary rollout workspace handles model releases.",
    limits: "This is a local, single-process rollout lab. State and reports live in memory, and a restart restores the original stable release. Evaluation uses four fixed samples, not user uploads. Controls are unauthenticated and intended for the loopback-bound local service.",
    prerequisites: "Docker with Compose. Run from the cloned repository. The first build downloads the dependencies and pretrained model weights.",
    commands: "docker compose up --build",
    localAddress: "localhost:8000",
    guides: [
      { label: "Setup & development", path: "docs/development.md" },
      { label: "Evaluation dataset", path: "evaluation/README.md" },
    ],
  },
  {
    slug: "snitchilibrium",
    name: "Snitchilibrium",
    category: "Multi-agent simulation · Game theory",
    question: "When does cooperation become a better strategy than betrayal?",
    description: "A living arena of competing personalities. Autonomous agents gather resources, form alliances, and betray each other as individual incentives collide with collective survival.",
    repo: "https://github.com/oleg-volkov-dev/Snitchilibrium",
    logo: "/projects/snitchilibrium.svg",
    logoAlt: "Snitchilibrium raven",
    accent: "#54dfc4",
    tools: ["React", "TypeScript", "Zustand", "Vite"],
    headline: "Cooperate. Compete. Betray.",
    introduction: "Snitchilibrium turns game-theoretic incentives into something you can watch. Each agent weighs its own needs, nearby threats, and relationships before acting. A Loyalist may hold an alliance together while a Manipulator sees an opportunity to defect. Configure the world, choose the cast, then follow the consequences through the arena, event log, and alliance view.",
    artwork: snitchilibriumArtwork,
    workflowTitle: "A world shaped by individual decisions.",
    scenariosTitle: "Different paths to the same finish line.",
    scenarioLabel: "Win condition",
    workflow: [
      { title: "Set the stage", description: "Choose the map, resources, obstacles, and death-zone timing. Use preset personalities or randomized traits." },
      { title: "Weigh an action", description: "Agents score actions using traits, limited vision, remembered encounters, and a degree of decision noise." },
      { title: "Make a move", description: "Gather, fight, heal, share, or ally. A betrayal changes both resources and relationships across the group." },
      { title: "See what emerges", description: "Inspect agents and follow alliances as the arena closes in. Win through resources, survival, or lasting cooperation." },
    ],
    decisions: [
      { title: "Equal budgets, different instincts", description: "Every agent has the same total trait budget. Aggression, trust, loyalty, greed, risk tolerance, memory, irrationality, and intellect distribute that budget differently, giving each archetype a distinct set of tradeoffs." },
      { title: "Cooperation has tangible value", description: "Allies share vision and split gathered and looted resources. Nearby allies strengthen attacks, while loyal agents support teammates. Betrayal offers an immediate resource gain but breaks group bonds and damages reputation." },
      { title: "A world that pushes back", description: "Agents only see within a memory-derived radius, and remember encounters and resources. A closing death zone puts pressure on those decisions; a comfortable gathering strategy may become dangerous as space runs out." },
    ],
    scenarios: [
      { name: "Accumulate", description: "Gather and protect resources, weigh the value of sharing, and decide whether a betrayal is worth its consequences.", outcome: "Reach the resource threshold" },
      { name: "Outlast", description: "Survive combat and the closing death zone when no agent has secured a resource victory.", outcome: "Be the last agent alive" },
      { name: "Coexist", description: "All surviving agents belong to one alliance and keep it intact through the cooperation countdown.", outcome: "Win together" },
    ],
    scenarioNote: "These are possible win conditions, not guaranteed outcomes for particular archetypes. Runs also stop at the configured tick limit; simultaneous elimination leaves no winner.",
    screenshot: snitchilibriumDashboard,
    screenshotAlt: "Snitchilibrium arena with character sprites, alliance connections, a leaderboard, and the selected Berserker’s traits.",
    screenshotCaption: "The arena makes relationships visible. Select an agent to inspect its traits and shared vision, or follow the event log and active alliances.",
    limits: "The characters are autonomous, trait-driven simulation agents. Their behavior comes from the rules and utility scores in the engine, not learned policies or language models. The sandbox explores how those assumptions interact; it does not establish a universally winning strategy or model real human behavior.",
    prerequisites: "Use the repository’s documented Node.js 20 setup with nvm. Run these commands from the cloned repository.",
    commands: "nvm use 20\nnpm install\nnpm run dev",
    localAddress: "localhost:5173",
    guides: [
      { label: "Archetypes & trait presets", path: "src/simulation/presets.ts" },
      { label: "Agent decision logic", path: "src/simulation/agent.ts" },
      { label: "Simulation engine", path: "src/simulation/engine.ts" },
    ],
    footer: "Individual incentives. Collective consequences.",
  },
];
