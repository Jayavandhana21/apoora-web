import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo-white.webp";
import Button from "../ui/Button.jsx";

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/aboutus" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Gallery", to: "/gallery" },
  { label: "FAQ", to: "/faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled || open ? "bg-ink/85 shadow-lg backdrop-blur-xl ring-1 ring-white/10" : "bg-transparent"
        }`}
      >
        <Link to="/" aria-label="Apoora home">
          <img src={logo} alt="Apoora" className="h-9 w-auto sm:h-10" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? "bg-white/15 text-white" : "text-white/70 hover:text-white"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button to="/contact" variant="glass" className="!py-2">Contact Us</Button>
          <Button to="/login" className="!py-2">Partner Portal</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="grid size-10 place-items-center rounded-full text-white lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`mx-auto mt-2 max-w-7xl origin-top overflow-hidden rounded-3xl bg-ink/95 ring-1 ring-white/10 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 p-3">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-base font-medium ${
                    isActive ? "bg-white/10 text-white" : "text-white/75"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="mt-2 grid grid-cols-2 gap-2">
            <Button to="/contact" variant="glass">Contact Us</Button>
            <Button to="/login">Partner Portal</Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
