export default function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 py-1">
        {row.map((t, i) => (
          <span
            key={i}
            className="glass whitespace-nowrap rounded-full px-6 py-2.5 font-display text-base font-semibold text-white/90 sm:text-lg"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
