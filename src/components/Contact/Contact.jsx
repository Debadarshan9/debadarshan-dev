import { motion } from "framer-motion";
import {
  useScrollAnimation,
  fadeUpVariants,
} from "../../hooks/useScrollAnimation";
import { useForm } from "react-hook-form";
import { useState } from "react";
import {
  Send,
  Mail,
  Github,
  Linkedin,
  CheckCircle,
  MapPin,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import {
  EMAIL_SERVICE_ID,
  EMAIL_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
} from "../../config/env.js";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    handle: "@debadarshan9",
    href: "https://github.com/debadarshan9",
    color: "var(--text-primary)",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "debadarshan-maharana",
    href: "https://linkedin.com/in/debadarshan-maharana-40b2b2255",
    color: "#0a66c2",
  },
  {
    icon: Mail,
    label: "Email",
    handle: "debadarshanmaharana@protonmail.com",
    href: "mailto:debadarshanmaharana@protonmail.com",
    color: "var(--accent-cyan)",
  },
];

export default function Contact() {
  const { ref, isInView } = useScrollAnimation();
  const [formState, setFormState] = useState("idle"); // idle | loading | success | error

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setFormState("loading");
    try {
      await emailjs.send(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        },
        EMAILJS_PUBLIC_KEY,
      );

      setFormState("success");
      reset();
      setTimeout(() => setFormState("idle"), 4000);
    } catch (error) {
      console.error(error);
      setFormState("idle");
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none font-body`;
  const inputStyle = {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border-color)",
    color: "var(--text-primary)",
    fontFamily: "DM Sans, sans-serif",
  };

  return (
    <section id="contact">
      <div className="section-container" ref={ref}>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <motion.p
              className="section-tag"
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              05 — Contact
            </motion.p>
            <motion.h2
              className="section-title"
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={1}
            >
              Let's <span className="gradient-text">Work</span>
              <br />
              Together
            </motion.h2>

            <motion.p
              className="text-base leading-relaxed mb-10"
              style={{ color: "var(--text-secondary)" }}
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={2}
            >
              I'm actively open to new opportunities — full-time roles,
              freelance projects, or just a chat about React and frontend
              architecture. Drop me a message!
            </motion.p>

            {/* Location */}
            <motion.div
              className="flex items-center gap-2 mb-8"
              style={{ color: "var(--text-secondary)" }}
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={3}
            >
              <MapPin size={15} style={{ color: "var(--accent-cyan)" }} />
              <span className="text-sm font-mono">
                Odisha, India · Available Remotely
              </span>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="space-y-3"
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={4}
            >
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group"
                    style={{
                      border: "1px solid var(--border-color)",
                      background: "var(--card-bg)",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "var(--bg-secondary)" }}
                    >
                      <Icon size={18} style={{ color: s.color }} />
                    </div>
                    <div>
                      <p
                        className="text-xs font-mono tracking-wide uppercase"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {s.label}
                      </p>
                      <p
                        className="text-sm font-medium"
                        style={{
                          fontFamily: "DM Sans, sans-serif",
                          color: "var(--text-primary)",
                        }}
                      >
                        {s.handle}
                      </p>
                    </div>
                    <div
                      className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: "var(--accent-cyan)" }}
                    >
                      →
                    </div>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            className="card"
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={2}
          >
            <h3
              className="text-xl font-bold mb-6"
              style={{
                fontFamily: "Syne, sans-serif",
                color: "var(--text-primary)",
              }}
            >
              Send a Message
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="text-xs font-mono tracking-wide uppercase block mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Name *
                  </label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    placeholder="John Doe"
                    className={inputClass}
                    style={{
                      ...inputStyle,
                      borderColor: errors.name
                        ? "#f87171"
                        : "var(--border-color)",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--accent-cyan)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.name
                        ? "#f87171"
                        : "var(--border-color)")
                    }
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="text-xs font-mono tracking-wide uppercase block mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Email *
                  </label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Invalid email",
                      },
                    })}
                    placeholder="john@company.com"
                    className={inputClass}
                    style={{
                      ...inputStyle,
                      borderColor: errors.email
                        ? "#f87171"
                        : "var(--border-color)",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--accent-cyan)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.email
                        ? "#f87171"
                        : "var(--border-color)")
                    }
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400 mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  className="text-xs font-mono tracking-wide uppercase block mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Subject
                </label>
                <input
                  {...register("subject")}
                  placeholder="Job Opportunity / Freelance Project / Just Saying Hi"
                  className={inputClass}
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent-cyan)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border-color)")
                  }
                />
              </div>

              <div>
                <label
                  className="text-xs font-mono tracking-wide uppercase block mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Message *
                </label>
                <textarea
                  {...register("message", {
                    required: "Message is required",
                    minLength: {
                      value: 20,
                      message: "Please write at least 20 characters",
                    },
                  })}
                  rows={5}
                  placeholder="Hi Debadarshan, I came across your portfolio and..."
                  className={inputClass}
                  style={{
                    ...inputStyle,
                    borderColor: errors.message
                      ? "#f87171"
                      : "var(--border-color)",
                    resize: "none",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent-cyan)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = errors.message
                      ? "#f87171"
                      : "var(--border-color)")
                  }
                />
                {errors.message && (
                  <p className="text-xs text-red-400 mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={formState === "loading" || formState === "success"}
                className="w-full btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {formState === "loading" ? (
                  <>
                    <div
                      className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"
                      style={{ borderColor: "#050709" }}
                    />
                    Sending...
                  </>
                ) : formState === "success" ? (
                  <>
                    <CheckCircle size={16} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>

              {formState === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-green-400 flex items-center justify-center gap-2"
                >
                  <CheckCircle size={14} />
                  Thanks! I'll get back to you within 24 hours.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
