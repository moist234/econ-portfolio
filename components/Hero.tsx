export default function Hero() {
  return (
    <section className="py-16 flex flex-col sm:flex-row items-start sm:items-center gap-10">
      {/* Photo placeholder */}
      <div className="shrink-0">
        <div
          className="w-28 h-28 rounded-2xl card flex items-center justify-center text-3xl font-semibold"
          style={{ color: "var(--accent)", backgroundColor: "color-mix(in srgb, var(--accent) 10%, var(--bg-card))" }}
          aria-label="Profile photo placeholder"
        >
          JV
        </div>
      </div>

      {/* Text */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            Jordi Visser
          </h1>
          <p className="mt-1 text-sm font-medium" style={{ color: "var(--accent)" }}>
            Economics & Business · Finance · Data Science — Northeastern University
          </p>
        </div>
        <p className="text-secondary leading-relaxed max-w-xl text-sm">
          Sophomore at Northeastern studying Economics &amp; Business with a Finance
          concentration and Data Science minor. Passionate about markets,
          quantitative analysis, and turning data into decisions.
        </p>
        <div className="flex gap-3 pt-1">
          <a
            href="#projects"
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)" }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-lg text-sm font-medium card hover:shadow-none text-primary"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
