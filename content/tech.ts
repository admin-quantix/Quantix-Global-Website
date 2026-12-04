/** quantix.global/tech-stack, plus technologies named on the service pages and in case studies. */

export const techGroups = [
  {
    key: "frontend",
    title: "Frontend",
    items: [
      { name: "React", role: "Modern UI library" },
      { name: "Next.js", role: "Full-stack framework" },
      { name: "TypeScript", role: "Type-safe JavaScript" },
      { name: "Tailwind CSS", role: "Utility-first CSS" },
    ],
  },
  {
    key: "backend",
    title: "Backend",
    items: [
      { name: "Go", role: "High performance" },
      { name: "Rust", role: "Systems programming" },
      { name: "Node.js", role: "JavaScript runtime" },
      { name: "Python", role: "AI & data science" },
    ],
  },
  {
    key: "cloud",
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", role: "Cloud infrastructure" },
      { name: "Docker", role: "Containerization" },
      { name: "Kubernetes", role: "Orchestration" },
      { name: "Terraform", role: "Infrastructure as Code" },
    ],
  },
  {
    key: "data",
    title: "Databases & Storage",
    items: [
      { name: "PostgreSQL", role: "Relational database" },
      { name: "MongoDB", role: "NoSQL database" },
      { name: "Redis", role: "In-memory cache" },
      { name: "Elasticsearch", role: "Search engine" },
    ],
  },
] as const;

export const alsoUsed = {
  services: [
    "Vue.js / Nuxt.js",
    "Express",
    "Django",
    "Java / Spring",
    "C# / .NET",
    "MySQL",
    "Microsoft Azure",
    "Google Cloud Platform",
    "React Native",
    "Flutter",
    "Electron",
  ],
  caseStudies: ["TensorFlow", "WebRTC", "MQTT", "InfluxDB", "Grafana", "Azure IoT"],
} as const;
