import { motion } from "framer-motion";
import {
  useScrollAnimation,
  fadeUpVariants,
} from "../../hooks/useScrollAnimation";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";

const timeline = [
  {
    type: "work",
    role: "React.js Developer",
    company: "RapidAML (Enterprise Compliance Platform)",
    location: "Remote / India",
    period: "Feb, 2025 - Feb, 2026",
    duration: "1+ Year",
    current: false,
    points: [
      "Developed and maintained scalable UI components for an AML/KYC compliance platform serving financial institutions.",
      "Implemented Redux Toolkit for predictable global state management across complex multi-step workflows.",
      "Integrated multiple REST APIs, handling async states, error boundaries, and optimistic updates.",
      "Built dynamic, validated forms using React Hook Form with custom field components and schema-based validation.",
      "Improved app performance via React.lazy, Suspense, and strategic code splitting — reducing initial bundle by ~30%.",
      "Collaborated with backend and design teams in Agile sprints, participating in code reviews and architecture discussions.",
    ],
    tech: [
      "React.js",
      "Redux Toolkit",
      "React Hook Form",
      "Material UI",
      "REST APIs",
      "Git",
    ],
  },
  {
    type: "education",
    role: "Bachelor of Technology (B.Tech)",
    company: "Computer Science & Engineering",
    location: "Odisha, India",
    period: "2021 - 2025",
    duration: "4 Years",
    current: false,
    points: [
      "Completed B.Tech in Computer Science with focus on web technologies and software engineering.",
      "Built multiple full-stack projects during coursework, strengthening JavaScript and React foundations.",
      "Active in tech communities, participated in hackathons and coding competitions.",
    ],
    tech: ["C", "Java", "Python", "JavaScript", "HTML/CSS", "SQL"],
  },
];

export default function Experience() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="experience" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <div className="mb-16">
          <motion.p
            className="section-tag"
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            04 — Experience
          </motion.p>
          <motion.h2
            className="section-title"
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={1}
          >
            My <span className="gradient-text">Journey</span>
          </motion.h2>
        </div>

        <div className="relative max-w-3xl">
          {/* Vertical line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, var(--accent-cyan), transparent)",
            }}
          />

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const Icon = item.type === "work" ? Briefcase : GraduationCap;
              return (
                <motion.div
                  key={index}
                  className="relative pl-16"
                  variants={fadeUpVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  custom={index + 2}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: item.current
                        ? "var(--accent-cyan)"
                        : "var(--bg-primary)",
                      border: `2px solid ${item.current ? "var(--accent-cyan)" : "var(--border-color)"}`,
                      boxShadow: item.current
                        ? "0 0 20px rgba(34,211,238,0.3)"
                        : "none",
                    }}
                  >
                    <Icon
                      size={16}
                      style={{
                        color: item.current
                          ? "#050709"
                          : "var(--text-secondary)",
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="card">
                    {/* Header */}
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3
                            className="text-xl font-bold"
                            style={{
                              fontFamily: "Syne, sans-serif",
                              color: "var(--text-primary)",
                            }}
                          >
                            {item.role}
                          </h3>
                          {item.current && (
                            <span
                              className="px-2 py-0.5 rounded-full text-xs font-mono"
                              style={{
                                background: "rgba(34,211,238,0.1)",
                                color: "var(--accent-cyan)",
                                border: "1px solid rgba(34,211,238,0.2)",
                              }}
                            >
                              Current
                            </span>
                          )}
                        </div>
                        <p
                          className="text-sm font-semibold"
                          style={{
                            color: "var(--accent-cyan)",
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {item.company}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className="flex items-center gap-1.5 text-xs font-mono"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <Calendar size={12} />
                          {item.period}
                        </span>
                        <span
                          className="flex items-center gap-1.5 text-xs font-mono"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <MapPin size={12} />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Bullet points */}
                    <ul className="space-y-2 mb-5">
                      {item.points.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <span
                            className="w-1 h-1 rounded-full flex-shrink-0 mt-2"
                            style={{ background: "var(--accent-cyan)" }}
                          />
                          {pt}
                        </li>
                      ))}
                    </ul>

                    {/* Tech chips */}
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <span key={t} className="skill-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
