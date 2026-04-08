import { motion } from "framer-motion";
import {
  useScrollAnimation,
  fadeUpVariants,
} from "../../hooks/useScrollAnimation";

// const skillCategories = [
//   {
//     category: "Frontend Core",
//     color: "var(--accent-cyan)",
//     skills: [
//       { name: "React.js", level: 90, icon: "⚛️" },
//       { name: "JavaScript ES6+", level: 88, icon: "🟨" },
//       { name: "HTML5 & CSS3", level: 92, icon: "🎨" },
//       { name: "Tailwind CSS", level: 85, icon: "🌊" },
//     ],
//   },
//   {
//     category: "State & Data",
//     color: "var(--accent-amber)",
//     skills: [
//       { name: "Redux Toolkit", level: 82, icon: "🔄" },
//       { name: "REST APIs", level: 86, icon: "🔗" },
//       { name: "React Hook Form", level: 80, icon: "📋" },
//     ],
//   },
//   {
//     category: "UI & Tooling",
//     color: "#a78bfa",
//     skills: [
//       { name: "Material UI", level: 80, icon: "🎭" },
//       { name: "Framer Motion", level: 75, icon: "✨" },
//       { name: "Git & GitHub", level: 84, icon: "🔀" },
//       { name: "Vite", level: 78, icon: "⚡" },
//     ],
//   },
// ];

const skillCategories = [
  {
    category: "Frontend Core",
    color: "var(--accent-cyan)",
    skills: [
      { name: "React.js", level: 90, icon: "⚛️" },
      { name: "JavaScript (ES6+)", level: 88, icon: "⚡" },
      { name: "HTML5", level: 92, icon: "🌐" },
      { name: "CSS3", level: 90, icon: "🎨" },
      { name: "Tailwind CSS", level: 85, icon: "💨" },
      { name: "SCSS", level: 82, icon: "🎀" },
    ],
  },
  {
    category: "State & Data",
    color: "var(--accent-amber)",
    skills: [
      { name: "Redux Toolkit", level: 85, icon: "🧰" },
      { name: "Redux Thunk", level: 80, icon: "🔄" },
      { name: "REST APIs", level: 86, icon: "🔗" },
      { name: "React Hook Form", level: 82, icon: "📋" },
      { name: "Async/Await", level: 84, icon: "⏳" },
    ],
  },
  {
    category: "UI & Tooling",
    color: "#a78bfa",
    skills: [
      { name: "Material UI", level: 82, icon: "🧩" },
      { name: "Bootstrap", level: 80, icon: "🅱️" },
      { name: "Vite", level: 80, icon: "⚡" },
      { name: "Git & GitHub", level: 84, icon: "🐙" },
      { name: "Chrome DevTools", level: 83, icon: "🛠️" },
      { name: "Responsive Design", level: 88, icon: "📱" },
    ],
  },
];

const techTags = [
  "React.js",
  "Redux Toolkit",
  "JavaScript (ES6+)",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "SASS",
  "Material UI",
  "REST APIs",
  "React Hook Form",
  "Git",
  "GitHub",
  "Vite",
  "Responsive Design",
  "Lazy Loading",
  "Code Splitting",
  "React Router",
  "Axios",
];

function SkillBar({ name, level, icon, color, delay, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ delay, duration: 0.5 }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span
          className="flex items-center gap-2 text-sm font-medium"
          style={{
            borderColor: "var(--border-color)",
            background: "var(--bg-secondary)",
            color: "var(--text-primary)",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          <span>{icon}</span>
          {name}
        </span>
        {/* <span
          className="text-xs font-mono"
          style={{ color: "var(--text-secondary)" }}
        >
          {level}%
        </span> */}
      </div>
      {/* <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            delay: delay + 0.2,
            duration: 0.8,
            ease: [0.25, 0.4, 0.25, 1],
          }}
        />
      </div> */}
    </motion.div>
  );
}

export default function Skills() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="skills" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <div className="text-center mb-16">
          <motion.p
            className="section-tag justify-center"
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            02 — Skills
          </motion.p>
          <motion.h2
            className="section-title"
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={1}
          >
            My <span className="gradient-text">Tech Stack</span>
          </motion.h2>
          <motion.p
            className="text-base max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={2}
          >
            Tools and technologies I work with daily to build production-grade
            web applications.
          </motion.p>
        </div>

        {/* Skill Category Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.category}
              className="card"
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={ci + 2}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ background: cat.color }}
                />
                <h3
                  className="font-semibold"
                  style={{
                    fontFamily: "Syne, sans-serif",
                    color: "var(--text-primary)",
                  }}
                >
                  {cat.category}
                </h3>
              </div>
              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  {...skill}
                  color={cat.color}
                  delay={ci * 0.1 + si * 0.08}
                  isInView={isInView}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech Tags Cloud */}
        <motion.div
          className="flex flex-wrap gap-2 justify-center"
          variants={fadeUpVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={5}
        >
          {techTags.map((tag, i) => (
            <motion.span
              key={tag}
              className="skill-pill cursor-default"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
              }
              transition={{ delay: 0.3 + i * 0.04 }}
              whileHover={{ scale: 1.05 }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
