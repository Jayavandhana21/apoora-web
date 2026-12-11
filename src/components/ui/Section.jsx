import { motion } from "motion/react";

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, text, light = false, className = "" }) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow && (
        <span className="mb-4 inline-block rounded-full bg-brand-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-700">
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl font-extrabold sm:text-4xl lg:text-5xl ${light ? "!text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 text-base sm:text-lg ${light ? "text-white/70" : "text-slate-500"}`}>{text}</p>}
    </div>
  );
}

// Fade-up on scroll
export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
