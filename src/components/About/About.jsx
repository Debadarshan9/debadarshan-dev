import { motion } from "framer-motion";
import {
  useScrollAnimation,
  fadeUpVariants,
} from "../../hooks/useScrollAnimation";
import { Code2, Zap, Users, Coffee } from "lucide-react";

const traits = [
  {
    icon: Code2,
    label: "Clean Code",
    desc: "Writing maintainable, well-structured code is a non-negotiable.",
  },
  {
    icon: Zap,
    label: "Performance",
    desc: "Lazy loading, code splitting, and optimization are built-in habits.",
  },
  {
    icon: Users,
    label: "Collaboration",
    desc: "Thrive in team environments with clear communication.",
  },
  {
    icon: Coffee,
    label: "Always Learning",
    desc: "Constantly exploring new patterns and React ecosystem tools.",
  },
];

export default function About() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="relative">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-16 items-center" ref={ref}>
          {/* Left: Text */}
          <div>
            <motion.p
              className="section-tag"
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={0}
            >
              01 — About Me
            </motion.p>

            <motion.h2
              className="section-title"
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={1}
            >
              Building the web,
              <br />
              <span className="gradient-text">one component</span>
              <br />
              at a time.
            </motion.h2>

            <motion.p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--text-secondary)" }}
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={2}
            >
              React.js Developer with 1+ year of experience building scalable
              and responsive web applications. I specialize in creating
              pixel-perfect UIs from Figma designs, managing complex state with
              Redux Toolkit, and integrating REST APIs. Previously contributed
              to{" "}
              <strong style={{ color: "var(--text-primary)" }}>RapidAML</strong>
              , an enterprise AML & KYC compliance platform.
            </motion.p>

            <motion.p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--text-secondary)" }}
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={3}
            >
              My approach combines clean architecture with a strong eye for UI.
              I care deeply about the developer experience and end-user
              experience equally — from Redux state design to pixel-perfect
              responsiveness.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-2"
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={4}
            >
              {[
                "React.js",
                "Redux Toolkit",
                "JavaScript ES6+",
                "Tailwind CSS",
                "Material UI",
                "REST APIs",
              ].map((tag) => (
                <span key={tag} className="skill-pill">
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Trait Cards */}
          <div className="grid grid-cols-2 gap-4">
            {traits.map((trait, i) => {
              const Icon = trait.icon;
              return (
                <motion.div
                  key={trait.label}
                  className="card group cursor-default"
                  variants={fadeUpVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  custom={i + 2}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300"
                    style={{
                      background: "rgba(34,211,238,0.08)",
                      border: "1px solid rgba(34,211,238,0.15)",
                    }}
                  >
                    <Icon size={18} style={{ color: "var(--accent-cyan)" }} />
                  </div>
                  <h3
                    className="font-semibold mb-2 text-sm"
                    style={{
                      fontFamily: "Syne, sans-serif",
                      color: "var(--text-primary)",
                    }}
                  >
                    {trait.label}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {trait.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
