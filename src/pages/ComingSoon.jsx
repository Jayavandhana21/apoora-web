export default function ComingSoon({ title }) {
  return (
    <section className="grid min-h-[60vh] place-items-center px-6 pt-32 pb-20 text-center">
      <div>
        <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-4 text-slate-500">This page will be redesigned in the next step.</p>
      </div>
    </section>
  );
}
