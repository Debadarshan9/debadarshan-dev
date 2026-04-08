import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-color)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div
          className="flex items-center gap-2 text-sm"
          style={{
            color: "var(--text-secondary)",
            fontFamily: "JetBrains Mono, monospace",
          }}
        >
          <span style={{ color: "var(--accent-cyan)" }}>&lt;DM /&gt;</span>
          <span>·</span>
          <span>React.js Developer · {year}</span>
        </div>

        <p
          className="text-xs flex items-center gap-1.5"
          style={{
            color: "var(--text-secondary)",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          Built with React + Vite + Framer Motion
          <Heart
            size={11}
            fill="currentColor"
            style={{ color: "var(--accent-amber)" }}
          />
        </p>

        <div className="flex items-center gap-3">
          {[
            { href: "https://github.com/debadarshan9", Icon: Github },
            {
              href: "https://linkedin.com/in/debadarshan-maharana-40b2b2255",
              Icon: Linkedin,
            },
            { href: "mailto:debadarshanmaharana@protonmail.com", Icon: Mail },
          ].map(({ href, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
