import { Link } from "react-router-dom";
import { Mail, Facebook, Instagram } from "lucide-react";
import logo from "../../assets/logo-white.webp";
import { Container } from "../ui/Section.jsx";

const FACEBOOK = "https://www.facebook.com/people/Apoora-App/pfbid02dF6MkGzCdbw6iZaTTnhwb3ba4sezwqepLr3ckfqx1jLLz5kqtqPHFMAPkL8MmNJal/";
const INSTAGRAM = "https://www.instagram.com/apooraapp?utm_source=qr&igsh=M28wcTI3cGNqd2pi";

const cols = [
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/aboutus" },
      { label: "Testimonials", to: "/testimonials" },
      { label: "Gallery", to: "/gallery" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[120px]" />
      <Container className="relative py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <img src={logo} alt="Apoora" className="h-12 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Create personalized daily wishes, posters and quotes in your language — and turn every
              connection into a reward.
            </p>
            <div className="mt-5 flex gap-3">
              <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook" className="glass grid size-10 place-items-center rounded-full transition hover:bg-brand-600">
                <Facebook size={18} />
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="glass grid size-10 place-items-center rounded-full transition hover:bg-brand-600">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-widest !text-white">{c.title}</h3>
              <ul className="space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="transition hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest !text-white">Get in touch</h3>
            <a href="mailto:info@apoora.com" className="inline-flex items-center gap-2 text-sm transition hover:text-white">
              <Mail size={16} /> info@apoora.com
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Apoora. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
