import { AtomIcon, BlocksIcon, SparklesIcon } from "@/components/site/innovation-icons";

/**
 * quantix.global/innovation. DESIGN.md D4: stale timelines ("2024", "2024–2025") and progress bars are
 * hidden until current numbers are supplied; unsourced industry trend percentages were dropped.
 */

export const innovationProjects = [
  {
    code: "LAB-01",
    status: "Production",
    title: "AI-Powered Code Generation",
    body: "Autonomous coding assistants that can generate, test and deploy production-ready applications.",
    impactLabel: "Impact",
    impact: "Up to 5x faster development",
  },
  {
    code: "LAB-02",
    status: "Beta testing",
    title: "AI Agent Data Analytics",
    body: "AI agents for F&B systems that read POS, inventory and delivery data across every outlet, answer questions in plain language and flag sales trends, stock risks and waste early.",
    impactLabel: "Target impact",
    impact: "Faster, data-led menu & stock decisions",
  },
  {
    code: "LAB-03",
    status: "Beta testing",
    title: "AI Agent Development Workflow",
    body: "AI agents in active use for Business Analysts, Project Managers and Solution Architects to assist our staff with their daily tasks.",
    impactLabel: "Target impact",
    impact: "Streamlined daily workflows across BA, PM & architecture",
  },
] as const;

/** "Emerging Technology Trends" from the live page, without the unsourced growth percentages. */
export const innovationFocus = [
  { title: "LLMs and Machine Learning", icon: SparklesIcon, body: "AI models creating human-like content." },
  { title: "Web3 technologies", icon: BlocksIcon, body: "Decentralized internet infrastructure." },
  { title: "Quantum computing", icon: AtomIcon, body: "Qubit-based processors for problems that are impractical for classical computers today." },
] as const;
