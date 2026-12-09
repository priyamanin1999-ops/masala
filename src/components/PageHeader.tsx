export default function PageHeader({ eyebrow, title, text, accent = "#E0A526" }: { eyebrow: string; title: string; text?: string; accent?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-earth/10">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-30 blur-3xl" style={{ background: accent }} />
      <div className="relative mx-auto max-w-7xl px-4 py-14">
        <p className="text-xs font-semibold uppercase tracking-[.3em] text-chilli">{eyebrow}</p>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-earth-soft">{text}</p>}
      </div>
    </section>
  );
}
