import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import PageHero from "../components/ui/PageHero.jsx";
import { Container, Reveal } from "../components/ui/Section.jsx";
import { postApi } from "../lib/api.js";

const initial = { name: "", emailid: "", phonenumber: "", district: "", state: "", pincode: "", message: "" };

const fields = [
  { name: "name", label: "Your Name", placeholder: "Enter your name", type: "text", autoComplete: "name" },
  { name: "emailid", label: "Your Email", placeholder: "info.user@gmail.com", type: "email", autoComplete: "email" },
  { name: "phonenumber", label: "Phone Number", placeholder: "10-digit mobile number", type: "tel", autoComplete: "tel", maxLength: 10, inputMode: "numeric" },
  { name: "district", label: "Your District", placeholder: "Ex. Coimbatore", type: "text" },
  { name: "state", label: "Your State", placeholder: "Ex. Tamil Nadu", type: "text" },
  { name: "pincode", label: "Your Pin code", placeholder: "Ex. 641019", type: "text", maxLength: 6, inputMode: "numeric" },
];

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 focus:outline-none";

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Name is required";
  if (!/^\S+@\S+\.\S+$/.test(f.emailid)) e.emailid = "Enter a valid email";
  if (!/^\d{10}$/.test(f.phonenumber)) e.phonenumber = "Enter a 10-digit phone number";
  if (!f.message.trim()) e.message = "Please write a message";
  return e;
}

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    let { name, value } = e.target;
    if (name === "phonenumber" || name === "pincode") value = value.replace(/\D/g, "");
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSending(true);
    setStatus({ type: "", text: "" });
    try {
      const data = await postApi("postContact", { ...form, status: 1 });
      setStatus({ type: "ok", text: data?.message || "Your message has been sent successfully!" });
      setForm(initial);
    } catch (err) {
      setStatus({ type: "err", text: err.message || "Network error. Please try again later." });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk" text="Questions, feedback or ideas? Write to us and we'll get back to you." />

      <section className="bg-brand-50 py-16 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="space-y-5">
            {[
              { icon: Mail, title: "Email", text: "apoora2025@gmail.com", href: "mailto:apoora2025@gmail.com" },
              { icon: MapPin, title: "Address", text: "PRN Complex, Housing Unit, Mettupalayam Rd, Coimbatore, TN 641030" },
            ].map(({ icon: Icon, title, text, href }) => {
              const Tag = href ? "a" : "div";
              return (
                <Tag key={title} href={href} className="group flex items-start gap-4 rounded-3xl bg-ink p-6 text-white shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient"><Icon size={22} /></span>
                  <span>
                    <span className="block text-xs font-bold tracking-widest text-sun uppercase">{title}</span>
                    <span className="mt-1 block break-words text-white/85">{text}</span>
                  </span>
                </Tag>
              );
            })}
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="rounded-4xl bg-white p-6 shadow-card sm:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label htmlFor={f.name} className="mb-1.5 block text-sm font-semibold text-ink">
                      {f.label}{["name", "emailid", "phonenumber"].includes(f.name) && <span className="text-brand-600"> *</span>}
                    </label>
                    <input id={f.name} value={form[f.name]} onChange={onChange} className={inputCls} {...f} />
                    {errors[f.name] && <p className="mt-1 text-xs text-red-600">{errors[f.name]}</p>}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
                    Message <span className="text-brand-600">*</span>
                  </label>
                  <textarea id="message" name="message" rows={5} value={form.message} onChange={onChange} placeholder="Write what you want, share with us!" className={inputCls} />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>
              </div>

              {status.text && (
                <div role="status" className={`mt-6 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${status.type === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                  {status.type === "ok" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />} {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-3.5 font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
              >
                {sending ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={18} /> Send message</>}
              </button>
            </form>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
