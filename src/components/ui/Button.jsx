import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 active:scale-[0.97]";

const variants = {
  primary: "bg-brand-gradient text-white shadow-glow hover:brightness-110 hover:-translate-y-0.5",
  glass: "glass text-white hover:bg-white/15",
  outline: "border border-brand-200 text-brand-700 hover:bg-brand-50",
  dark: "bg-ink text-white hover:bg-ink-soft",
};

export default function Button({ to, href, variant = "primary", className = "", children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href)
    return <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}
