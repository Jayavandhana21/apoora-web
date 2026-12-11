import { PenTool, LayoutTemplate, Share2, Heart, Sun, Flower2 } from "lucide-react";
import PageHero from "../components/ui/PageHero.jsx";
import Button from "../components/ui/Button.jsx";
import { Container, SectionHeading, Reveal } from "../components/ui/Section.jsx";
import phone1 from "../assets/phone-1.webp";

const pillars = [
  { icon: PenTool, title: "Create", text: "Apoora's editor gives you full creative control — no design skills required. Build from scratch or customize with ease." },
  { icon: LayoutTemplate, title: "Templates", text: "Beautifully designed templates for every use case — from personal to professional." },
  { icon: Share2, title: "Share", text: "Share your designs your way. Export in multiple formats and resolutions — without compromise." },
];

const kinds = [
  { icon: Sun, label: "Motivational" },
  { icon: Heart, label: "Festival" },
  { icon: Flower2, label: "Devotional" },
];

export default function AboutUs() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Connect, express and inspire every day"
        text="Design Smarter. Download Faster. Create with Confidence."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Who we are</h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Apoora is an innovative mobile app by <strong className="text-ink">Sparkdial Online Services Pvt. Ltd.</strong>,
              Coimbatore. It allows users to create and share Motivational, Festival and Devotional greetings.
              Apoora helps you connect, express and inspire every day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {kinds.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-brand-200">
                  <Icon size={16} /> {label}
                </span>
              ))}
            </div>
            <div className="mt-9">
              <Button to="/contact">Get in touch</Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto grid max-w-sm place-items-center">
              <div className="absolute inset-6 rounded-full bg-brand-gradient opacity-30 blur-3xl" />
              <img src={phone1} alt="Apoora app" className="relative w-56 animate-float drop-shadow-2xl sm:w-64" />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-brand-50 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="What you can do" title="Everything you need to create" />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="h-full rounded-3xl bg-white p-7 shadow-card transition hover:-translate-y-2 hover:shadow-glow">
                  <div className="mb-5 grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-slate-500">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
