import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import PageHero from "../components/ui/PageHero.jsx";
import { Container } from "../components/ui/Section.jsx";

const general = [
  ["What is the Apoora app?", "Apoora is a creative mobile app that lets you design and share personalized daily messages, greetings, and quotes. You can add your photo, name, and style to make every message unique and meaningful."],
  ["Who developed the Apoora app?", "Apoora is developed by Sparkdial Online Services Pvt. Ltd., based in Coimbatore, Tamil Nadu, India."],
  ["What kind of messages can I create with Apoora?", "You can create a wide variety of messages such as Good Morning, Good Night, Motivational, Festival Greetings, Devotional, Jokes, and Shayari posts."],
  ["Can I add my own photo and name to the messages?", "Yes! Apoora allows you to easily add your photo and name to any message template, making it personal and share-worthy."],
  ["In which languages is Apoora available?", "Apoora supports Tamil, Hindi, English, Telugu, Kannada, and Malayalam, so you can create and share messages in your preferred language."],
  ["Is Apoora free to use?", (
    <>
      Yes. Apoora is free to download and use.
      <br /><br />
      You can access many features at no cost. However, to share Premium Posters and Premium Videos, you need an Apoora Premium Subscription for just <strong>₹99 per month</strong>.
      <br /><br />
      As an Apoora Premium Member, you also become eligible to participate in the Apoora Referral Program, giving you an opportunity to earn referral rewards by referring active Premium Subscribers.
    </>
  )],
  ["How do I download the Apoora app?", "You can download Apoora from both the Google Play Store and the Apple App Store. Just search for “Apoora” and install."],
  ["Is my personal data safe with Apoora?", "Absolutely. Apoora respects your privacy and follows strict data protection policies. Your personal details are never shared without your consent."],
  ["Can I share my messages on social media?", "Yes, you can easily share your personalized messages on WhatsApp, Instagram, Facebook, and other platforms directly from the app."],
  ["How can I contact Apoora support?", "You can reach out to our support team via the Contact Us section in the app or by emailing support@sparkdial.com."],
];

const business = [
  ["What is the Apoora Referral Program?", "The Apoora Referral Program allows Active Apoora Premium Members to earn referral rewards by sharing their unique Referral Code with others."],
  ["Who can join the Referral Program?", "Only users with an active Apoora Premium Subscription (₹99/month) are eligible to participate."],
  ["Will I earn a reward if someone only downloads the app or registers?", "No. Referral Rewards are paid only when your referred user purchases and activates an Apoora Premium Subscription."],
  ["When will I receive my Referral Reward?", "You will receive your Referral Reward only after your referred user purchases and activates an Apoora Premium Subscription AND your own Premium Subscription remains active at the time of reward processing."],
  ["How much Referral Reward can I earn?", "You will earn ₹5 Referral Reward for every Active Premium Subscriber across Level 1 to Level 9, as per the Apoora Referral Plan."],
  ["What happens if my Premium Subscription expires?", "If either your Premium Subscription or your referred member's Premium Subscription is inactive or expired, Referral Rewards will not be generated for that period."],
  ["Can I earn from Free Users?", "No. Referral Rewards are available only for Active Premium Subscribers."],
  ["Where can I view my Referral Earnings?", "You can view your Team Details, Level-wise Referral Rewards, Wallet Balance, and Commission History from your Apoora Dashboard."],
  ["Can I withdraw my Referral Rewards?", "Yes. Referral Rewards can be withdrawn according to the Apoora Withdrawal Policy and the applicable minimum withdrawal limit."],
  ["How much can I earn?", (
    <>
      Your earning potential depends on the number of Active Premium Subscribers in your referral network.
      <strong className="mt-4 block text-ink">Example Monthly Earnings</strong>
      <ul className="mt-2 space-y-1">
        <li>• 100 Active Premium Subscribers → ₹500/month</li>
        <li>• 500 Active Premium Subscribers → ₹2,500/month</li>
        <li>• 1,000 Active Premium Subscribers → ₹5,000/month</li>
        <li>• 5,000 Active Premium Subscribers → ₹25,000/month</li>
        <li>• 10,000 Active Premium Subscribers → ₹50,000/month</li>
      </ul>
      <p className="mt-4 text-sm italic text-slate-500">
        <strong className="not-italic">Disclaimer:</strong> The above figures are provided for illustration purposes only. Actual earnings will vary based on your Active Referral Network, Premium Subscription Renewals, and the terms and conditions of the Apoora Referral Program.
      </p>
    </>
  )],
];

function Item({ q, a, open, onToggle, id }) {
  return (
    <div className={`overflow-hidden rounded-2xl border bg-white transition ${open ? "border-brand-300 shadow-glow" : "border-slate-200 shadow-card"}`}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`faq-${id}`}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-ink sm:px-6 sm:text-lg"
        >
          {q}
          <span className={`grid size-8 shrink-0 place-items-center rounded-full transition duration-300 ${open ? "rotate-45 bg-brand-gradient text-white" : "bg-brand-50 text-brand-700"}`}>
            <Plus size={18} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-5 leading-relaxed text-slate-600 sm:px-6">{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [tab, setTab] = useState("general");
  const [openIndex, setOpenIndex] = useState(0);
  const list = tab === "general" ? general : business;

  const switchTab = (t) => {
    setTab(t);
    setOpenIndex(0);
  };

  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" text="Everything you need to know about Apoora and the Referral Program." />
      <section className="bg-brand-50 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <div role="tablist" className="mx-auto mb-10 flex w-fit rounded-full bg-white p-1.5 shadow-card ring-1 ring-slate-200">
            {[["general", "General"], ["business", "Business"]].map(([k, label]) => (
              <button
                key={k}
                role="tab"
                aria-selected={tab === k}
                onClick={() => switchTab(k)}
                className={`rounded-full px-7 py-2.5 text-sm font-semibold transition ${
                  tab === k ? "bg-brand-gradient text-white shadow-glow" : "text-slate-600 hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {list.map(([q, a], i) => (
              <Item
                key={`${tab}-${i}`}
                id={`${tab}-${i}`}
                q={q}
                a={a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
