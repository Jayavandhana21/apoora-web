import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Smartphone, Apple, Users, Wallet, Languages, Sparkles, QrCode } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { Container, SectionHeading, Reveal } from "../components/ui/Section.jsx";
import CountUp from "../components/ui/CountUp.jsx";
import TiltCard from "../components/ui/TiltCard.jsx";
import Marquee from "../components/ui/Marquee.jsx";

import phone1 from "../assets/phone-1.webp";
import phone2 from "../assets/phone-2.webp";
import phone3 from "../assets/phone-3.webp";
import wishes from "../assets/cat-wishes.webp";
import stories from "../assets/cat-stories.webp";
import share from "../assets/cat-share.webp";
import business from "../assets/cat-business.webp";
import qr from "../assets/qr.webp";
import mark from "../assets/logo-mark.webp";

const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.sparkpik&hl=en";
const APP_STORE = "https://apps.apple.com/in/app/apoora/id6753679416";

const languages = ["English", "हिन्दी", "தமிழ்", "తెలుగు", "മലയാളം", "Wishes", "Quotes", "Stories", "Posters"];

const categories = [
  { title: "Wishes", img: wishes, text: "Daily greetings for every occasion." },
  { title: "Stories", img: stories, text: "Quotes & stories that inspire." },
  { title: "Share", img: share, text: "One tap to share anywhere." },
  { title: "Business", img: business, text: "Promote your brand with posters." },
];

const steps = [
  ["Install the app", "Download Apoora from the Google Play Store or Apple App Store."],
  ["Open & register", "Open the app and tap Sign In / Register."],
  ["Enter mobile number", "Type your mobile number and tap Send OTP."],
  ["Verify OTP", "Enter the OTP you receive by SMS and tap Verify."],
  ["Complete your profile", "Upload a profile photo and type your full name."],
  ["Choose preferences", "Select your preferred language and religion, then continue."],
  ["Finish", "Tap Finish — your inspiring poster / profile is ready."],
];

const features = [
  { icon: Languages, title: "Multi-language posters", text: "Express yourself in your own language with your name and photo on every message." },
  { icon: Wallet, title: "Instant cashback", text: "Track your growth and enjoy rewards as every connection turns into value." },
  { icon: Users, title: "9-level team earnings", text: "Invite friends and build a 9-level network to grow your earning potential together." },
  { icon: Sparkles, title: "Fresh content daily", text: "New wishes, quotes and posters added every day so you never run out." },
];

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yCenter = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const ySide = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 lg:pb-24">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -top-32 left-1/4 -z-10 size-[30rem] rounded-full bg-brand-500/35 blur-[130px]" />
      <div className="absolute top-40 right-0 -z-10 size-[26rem] rounded-full bg-pink-glow/25 blur-[130px]" />
      <div className="absolute bottom-0 left-0 -z-10 size-[22rem] rounded-full bg-indigo-500/20 blur-[120px]" />

      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <motion.div style={{ y: yText }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-white/80">
              <span className="size-2 animate-pulse rounded-full bg-mint" /> Posters · Wishes · Referrals
            </span>
            <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold !text-white sm:text-5xl lg:text-6xl">
              <span className="text-shine">Inspire Your</span> Posters & Referrals with Apoora
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Turn every connection into a reward and unlock your path to financial freedom. Track your
              growth, enjoy instant cashback and experience our commitment to empowering your financial future.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={PLAY_STORE}><Smartphone size={18} /> Install for Android</Button>
              <Button href={APP_STORE} variant="glass"><Apple size={18} /> Install for iOS</Button>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 text-white">
              {[
                [<CountUp key="a" to={9} />, "Level network"],
                [<CountUp key="b" to={4} suffix="+" />, "Poster types"],
                [<CountUp key="c" to={5} />, "Languages"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-extrabold text-brand-gradient">{v}</dt>
                  <dd className="mt-1 text-xs text-white/55">{l}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </motion.div>

        {/* Phones with scroll parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto flex h-[26rem] w-full max-w-lg items-end justify-center sm:h-[32rem]"
        >
          <div className="absolute inset-x-6 bottom-0 h-3/4 rounded-full bg-brand-500/30 blur-3xl" />
          <motion.div style={{ y: ySide }} className="absolute left-0 bottom-4 w-[34%] -rotate-6">
            <img src={phone2} alt="Apoora app preview" className="animate-float-slow drop-shadow-2xl" />
          </motion.div>
          <motion.div style={{ y: yCenter }} className="relative z-10 w-[42%]">
            <img src={phone1} alt="Apoora app home" className="animate-float drop-shadow-2xl" />
          </motion.div>
          <motion.div style={{ y: ySide }} className="absolute right-0 bottom-4 w-[34%] rotate-6">
            <img src={phone3} alt="Apoora app poster" className="animate-float-slow drop-shadow-2xl [animation-delay:1.5s]" />
          </motion.div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}
            className="glass absolute top-6 left-0 z-20 flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold text-white sm:left-2 sm:text-sm"
          >
            <span className="grid size-8 place-items-center rounded-xl bg-mint/20 text-mint"><Wallet size={16} /></span>
            Instant cashback
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }}
            className="glass absolute top-1/3 right-0 z-20 flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold text-white sm:right-2 sm:text-sm"
          >
            <span className="grid size-8 place-items-center rounded-xl bg-sun/20 text-sun"><Users size={16} /></span>
            9-level team
          </motion.div>
        </motion.div>
      </Container>

      <div className="mt-16 sm:mt-20">
        <Marquee items={languages} />
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="bg-dots absolute inset-x-0 top-0 h-64 [mask-image:linear-gradient(black,transparent)]" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Why Apoora?"
            title="Make every message truly yours"
            text="Create and share personalized daily messages and inspiring quotes with ease. Add your own photos, include your name and express yourself in multiple languages — brighten someone's day!"
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-2 hover:border-brand-200 hover:shadow-glow">
                <div className="absolute -right-10 -top-10 size-32 rounded-full bg-brand-100 opacity-0 blur-2xl transition group-hover:opacity-100" />
                <div className="relative mb-5 grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow transition group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={22} />
                </div>
                <h3 className="relative text-lg font-bold">{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Categories() {
  return (
    <section className="bg-brand-50 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Explore" title="Posters for every moment" text="Pick a category and share a beautiful, personalized poster in seconds." />
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <TiltCard>
                <article className="group overflow-hidden rounded-3xl bg-ink p-3 text-center shadow-card transition hover:shadow-glow sm:p-4">
                  <div className="overflow-hidden rounded-2xl bg-ink-soft">
                    <img src={c.img} alt={`${c.title} poster`} loading="lazy" className="aspect-[9/16] w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold !text-white">{c.title}</h3>
                  <p className="mt-1 hidden text-xs text-white/60 sm:block">{c.text}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Steps() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="h-full rounded-4xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
      <h3 className="text-2xl font-extrabold">Easy Registration</h3>
      <ol ref={ref} className="relative mt-8 space-y-7">
        <div className="absolute top-4 bottom-4 left-[15px] w-0.5 bg-slate-200">
          <motion.div style={{ height }} className="w-full bg-brand-gradient" />
        </div>
        {steps.map(([t, d], i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="relative flex gap-4"
          >
            <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-white ring-4 ring-white">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-ink">{t}</p>
              <p className="text-sm text-slate-500">{d}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function Benefits() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Core benefits" title="Discover the core benefits of Apoora" />
        </Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Steps />

          <Reveal delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-4xl bg-ink p-6 text-white sm:p-8">
              <div className="absolute -right-20 -top-20 size-72 rounded-full bg-brand-500/40 blur-[90px]" />
              <div className="absolute -bottom-24 -left-10 size-64 rounded-full bg-pink-glow/20 blur-[90px]" />
              <h3 className="relative text-2xl font-extrabold !text-white">Team & Referral Earnings</h3>
              <p className="relative mt-3 text-white/70">
                Invite friends and build your 9-level network to increase your earning potential together.
              </p>
              <div className="relative mt-8 space-y-3">
                {Array.from({ length: 9 }, (_, i) => (
                  <div key={i} className="flex items-center gap-3" style={{ paddingLeft: `${i * 0.9}rem` }}>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-gradient text-xs font-bold">L{i + 1}</span>
                    <div className="h-2.5 flex-1 rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${100 - i * 9}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: i * 0.08, ease: "easeOut" }}
                        className="h-full rounded-full bg-brand-gradient"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function DownloadCta() {
  return (
    <section className="px-3 pb-20 sm:px-6 sm:pb-28">
      <Container className="!px-0">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-4xl bg-ink px-6 py-14 sm:px-14 sm:py-16">
            <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-95" />
            <div className="bg-grid absolute inset-0 -z-10 opacity-40" />
            <div className="absolute -left-10 -bottom-20 -z-10 size-72 rounded-full bg-white/20 blur-3xl" />
            <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-3xl font-extrabold !text-white sm:text-5xl">So what are you waiting for?</h2>
                <p className="mt-4 max-w-md text-white/85">
                  Download the Apoora app and unlock powerful features designed for you.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={PLAY_STORE} variant="dark"><Smartphone size={18} /> Install for Android</Button>
                  <Button href={APP_STORE} variant="glass"><Apple size={18} /> Install for iOS</Button>
                </div>
              </div>
              <div className="mx-auto w-44 animate-float rounded-3xl bg-white p-3 text-center shadow-2xl">
                <img src={qr} alt="QR code to download Apoora" className="w-full rounded-xl" />
                <div className="mt-2 flex items-center justify-center gap-2">
                  <img src={mark} alt="" className="size-7 rounded-full" />
                  <span className="font-display font-bold text-ink">Apoora</span>
                </div>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-slate-500"><QrCode size={12} /> Scan to download</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Why />
      <Categories />
      <Benefits />
      <DownloadCta />
    </>
  );
}
