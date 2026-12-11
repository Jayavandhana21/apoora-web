import { motion } from "motion/react";
import { Container } from "./Section.jsx";

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -top-24 left-1/3 -z-10 size-[26rem] rounded-full bg-brand-500/35 blur-[120px]" />
      <div className="absolute top-10 right-0 -z-10 size-[20rem] rounded-full bg-pink-glow/20 blur-[120px]" />
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          {eyebrow && (
            <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-bold tracking-widest text-sun uppercase">
              {eyebrow}
            </span>
          )}
          <h1 className="mt-5 text-4xl font-extrabold !text-white sm:text-5xl lg:text-6xl">{title}</h1>
          {text && <p className="mx-auto mt-5 max-w-2xl text-base text-white/70 sm:text-lg">{text}</p>}
        </motion.div>
      </Container>
    </section>
  );
}
