import { motion } from "framer-motion";
import {
  useScrollAnimation,
  fadeUpVariants,
} from "../../hooks/useScrollAnimation";
import { ExternalLink, Github, Star, Shield, Layers, Zap } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "RapidAML",
    tagline: "Enterprise AML & KYC Compliance Platform",
    description:
      "An enterprise-grade compliance platform used by financial institutions to detect money laundering and automate KYC verification workflows. Built scalable, dynamic UI supporting complex regulatory data flows.",
    role: "Frontend Developer",
    featured: true,
    status: "Production",
    highlights: [
      {
        icon: Layers,
        text: "Scalable UI with React.js component architecture",
      },
      {
        icon: Shield,
        text: "Redux Toolkit for global compliance state management",
      },
      {
        icon: Zap,
        text: "Performance optimization via lazy loading & code splitting",
      },
      {
        icon: Star,
        text: "Dynamic forms with React Hook Form & custom validation",
      },
    ],
    tech: [
      "React.js",
      "Redux Toolkit",
      "React Hook Form",
      "REST APIs",
      "Material UI",
      "Lazy Loading",
    ],
    type: "Enterprise",
    year: "2025",
  },
  {
    id: 2,
    name: "Dev Portfolio",
    tagline: "This Very Website",
    description:
      "A modern, performance-first developer portfolio built with React + Vite + Framer Motion. Features dark/light mode, smooth scroll animations, and a clean editorial aesthetic.",
    role: "Personal Project",
    featured: false,
    status: "Live",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    type: "Personal",
    year: "2026",
    github: "https://github.com/debadarshan/debadarshan-dev",
  },
  {
    id: 3,
    name: "Form Builder",
    tagline: "Dynamic Form Generator",
    description:
      "A configurable drag-and-drop form builder with validation schemas, conditional logic, and JSON export. Built on top of React Hook Form with custom renderers.",
    role: "Personal Project",
    featured: false,
    status: "WIP",
    tech: ["React", "React Hook Form", "Tailwind CSS", "dnd-kit"],
    type: "Tool",
    year: "2026",
    github: "https://github.com/debadarshan9",
  },
];

const statusColors = {
  Production: {
    bg: "rgba(34,197,94,0.1)",
    text: "#22c55e",
    border: "rgba(34,197,94,0.2)",
  },
  Live: {
    bg: "rgba(34,211,238,0.08)",
    text: "var(--accent-cyan)",
    border: "rgba(34,211,238,0.2)",
  },
  WIP: {
    bg: "rgba(251,191,36,0.08)",
    text: "var(--accent-amber)",
    border: "rgba(251,191,36,0.2)",
  },
};

function FeaturedProject({ project, isInView }) {
  const { highlights, tech, status, name, tagline, description, year } =
    project;
  const sc = statusColors[status];

  return (
    <motion.div
      className="card relative overflow-hidden mb-8"
      variants={fadeUpVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={2}
      style={{
        background:
          "linear-gradient(135deg, var(--card-bg) 0%, rgba(34,211,238,0.03) 100%)",
      }}
    >
      {/* Featured badge */}
      <div
        className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono"
        style={{
          background: "rgba(251,191,36,0.1)",
          border: "1px solid rgba(251,191,36,0.25)",
          color: "var(--accent-amber)",
        }}
      >
        <Star size={11} fill="currentColor" /> Featured
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left */}
        <div>
          <div claassNme="flex items-center gap-3 mb-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-mono"
              style={{
                background: sc.bg,
                color: sc.text,
                border: `1px solid ${sc.border}`,
              }}
            >
              ● {status}
            </span>
            <span
              className="px-3 py-1 rounded-full text-xs font-mono"
              style={{ color: "var(--text-secondary)" }}
            >
              {year}
            </span>
          </div>

          <h3
            className="text-3xl font-bold mb-2"
            style={{
              fontFamily: "Syne, sans-serif",
              color: "var(--text-primary)",
            }}
          >
            {name}
          </h3>
          <p
            className="text-sm font-mono mb-4"
            style={{ color: "var(--accent-cyan)" }}
          >
            {tagline}
          </p>
          <p
            className="text-sm leading-relaxed mb-6"
            style={{ color: "var(--text-secondary)" }}
          >
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span key={t} className="skill-pill">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Highlights */}
        <div>
          <p
            className="text-xs font-mono tracking-widest uppercase mb-4"
            style={{ color: "var(--text-secondary)" }}
          >
            Key Contributions
          </p>
          <div className="space-y-4">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={
                    isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }
                  }
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: "rgba(34,211,238,0.08)",
                      border: "1px solid rgba(34,211,238,0.15)",
                    }}
                  >
                    <Icon size={14} style={{ color: "var(--accent-cyan)" }} />
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {h.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, delay, isInView }) {
  const { name, tagline, description, tech, status, year, github, live } =
    project;
  const sc = statusColors[status];

  return (
    <motion.div
      className="card h-full flex flex-col group"
      variants={fadeUpVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={delay}
    >
      <div className="flex justify-between items-start mb-4">
        <div claassNme="flex gap-2 mb-2">
          <span
            className="px-2.5 py-1 rounded-full text-xs font-mono"
            style={{
              background: sc.bg,
              color: sc.text,
              border: `1px solid ${sc.border}`,
            }}
          >
            {status}
          </span>
          <span
            className="px-2.5 py-1 rounded-full text-xs font-mono"
            style={{ color: "var(--text-secondary)" }}
          >
            {year}
          </span>
        </div>
        <div className="flex gap-2">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{
                background: "var(--bg-secondary)",
                color: "var(--text-secondary)",
              }}
            >
              <Github size={14} />
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "var(--bg-secondary)",
                color: "var(--text-secondary)",
              }}
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      <h3
        className="text-xl font-bold mb-1.5"
        style={{ fontFamily: "Syne, sans-serif", color: "var(--text-primary)" }}
      >
        {name}
      </h3>
      <p
        className="text-xs font-mono mb-3"
        style={{ color: "var(--accent-cyan)" }}
      >
        {tagline}
      </p>
      <p
        className="text-sm leading-relaxed flex-1 mb-4"
        style={{ color: "var(--text-secondary)" }}
      >
        {description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <span key={t} className="skill-pill text-xs">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, isInView } = useScrollAnimation();
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects">
      <div className="section-container" ref={ref}>
        <div className="mb-12">
          <motion.p
            className="section-tag"
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            03 — Projects
          </motion.p>
          <motion.h2
            className="section-title"
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={1}
          >
            What I've <span className="gradient-text">Built</span>
          </motion.h2>
        </div>

        {featured && <FeaturedProject project={featured} isInView={isInView} />}

        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              delay={i + 4}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
