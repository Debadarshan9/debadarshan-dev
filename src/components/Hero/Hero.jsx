import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Download, ArrowDown, Github, Linkedin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const codeSnippets = [
  {
    code: "const [state, dispatch] = useReducer(reducer, init)",
    top: "15%",
    right: "4%",
    delay: 0,
  },
  {
    code: 'React.lazy(() => import("./Component"))',
    top: "60%",
    right: "2%",
    delay: 0.5,
  },
  {
    code: "<Suspense fallback={<Loader />}>",
    top: "78%",
    left: "2%",
    delay: 1,
  },
  {
    code: "useEffect(() => { fetchData() }, [])",
    top: "20%",
    left: "2%",
    delay: 0.3,
  },
];

const FloatingCode = ({ code, top, left, right, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.8 }}
    className="absolute hidden xl:block"
    style={{ top, left, right }}
  >
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
      className="font-mono text-xs px-3 py-2 rounded-lg"
      style={{
        background: "rgba(34, 211, 238, 0.06)",
        border: "1px solid rgba(34, 211, 238, 0.15)",
        color: "rgba(34, 211, 238, 0.5)",
        backdropFilter: "blur(8px)",
        whiteSpace: "nowrap",
        maxWidth: "280px",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {code}
    </motion.div>
  </motion.div>
);

const StatBadge = ({ value, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.5 }}
    className="flex flex-col"
  >
    <span
      className="text-3xl md:text-4xl font-bold"
      style={{ fontFamily: "Syne, sans-serif", color: "var(--accent-cyan)" }}
    >
      {value}
    </span>
    <span
      className="text-xs tracking-widest uppercase mt-1"
      style={{
        color: "var(--text-secondary)",
        fontFamily: "JetBrains Mono, monospace",
      }}
    >
      {label}
    </span>
  </motion.div>
);

export default function Hero() {
  const [typedRole, setTypedRole] = useState("");
  const role = "React.js Developer";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedRole(role.slice(0, i + 1));
      i++;
      if (i >= role.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg noise-bg"
    >
      {/* Gradient orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Floating code snippets */}
      {codeSnippets.map((s, i) => (
        <FloatingCode key={i} {...s} />
      ))}

      <div className="section-container relative z-10 pt-32 pb-20">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono mb-10"
          style={{
            background: "rgba(34,211,238,0.08)",
            border: "1px solid rgba(34,211,238,0.2)",
            color: "var(--accent-cyan)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-4"
          style={{
            fontFamily: "Syne, sans-serif",
            color: "var(--text-primary)",
          }}
        >
          {/* Pookie Code 😃 */}
          {/* <motion.span
            initial={{ rotate: -45 }}
            className="absolute -top-3 -left-6 text-3xl"
            animate={{ x: [0, -5, 0], y: [0, -5, 0] }}
            transition={{
              duration: 4,
              delay: 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            🎀
          </motion.span> */}
          Debadarshan
          <br />
          <span className="gradient-text">Maharana</span>
        </motion.h1>

        {/* Typed role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-3 mb-6"
        >
          <span
            className="text-xl md:text-2xl font-mono font-light"
            style={{ color: "var(--text-secondary)" }}
          >
            &#123; {typedRole}
            <span
              className="animate-pulse"
              style={{ color: "var(--accent-cyan)" }}
            >
              _
            </span>
            &#125;
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-base md:text-lg max-w-xl leading-relaxed mb-10"
          style={{ color: "var(--text-secondary)" }}
        >
          Crafting performant, scalable web applications with React.js.
          Specialized in state architecture, API integration, and turning
          complex requirements into elegant UIs.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-4 mb-16"
        >
          <a href="/resume.pdf" download className="btn-primary">
            <Download size={15} />
            Download Resume
          </a>
          <button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-outline"
          >
            View My Work
          </button>
          <a
            href="https://github.com/debadarshan9"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            <Github size={17} />
          </a>
          <a
            href="https://linkedin.com/in/debadarshan-maharana-40b2b2255"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            <Linkedin size={17} />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-10 pt-8"
          style={{ borderTop: "1px solid var(--border-color)" }}
        >
          <StatBadge value="1+" label="Years Exp." delay={0.9} />
          <div style={{ width: "1px", background: "var(--border-color)" }} />
          <StatBadge value="10+" label="Projects Built" delay={1.0} />
          <div style={{ width: "1px", background: "var(--border-color)" }} />
          <StatBadge value="∞" label="Lines of Code" delay={1.1} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--text-secondary)" }}
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  );
}
