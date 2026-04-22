const interests = [
  {
    index: "01",
    title: "Asset Pricing & Market Microstructure",
    description:
      "How information gets priced into securities — order flow dynamics, bid-ask spreads, and liquidity provision. Interested in the mechanisms by which informed and uninformed traders interact to form prices, and what that implies for market efficiency.",
    coursework: ["Financial Management", "Macroeconomics"],
    methods: ["Time-series analysis", "Event studies", "Order book modeling"],
  },
  {
    index: "02",
    title: "Causal Inference in Economics",
    description:
      "Using quasi-experimental methods to cleanly identify treatment effects when randomization isn't possible. Focused on DiD, RDD, and PSM applied to policy evaluation and financial data — the question of what actually causes what.",
    coursework: ["ECON 3916", "Statistical Machine Learning"],
    methods: ["DiD", "RDD", "PSM", "IV estimation"],
  },
  {
    index: "03",
    title: "ML for Financial Forecasting",
    description:
      "Applying regularization, tree-based ensembles, and NLP to predict market variables and classify economic regimes. Interested in where classical econometrics ends and modern ML picks up — and when each is the right tool.",
    coursework: ["ECON 3916", "Statistical Machine Learning"],
    methods: ["Ridge / LASSO", "Gradient boosting", "Sentiment NLP"],
  },
];

const supabot = {
  metrics: [
    { label: "Win Rate", value: "67.8%" },
    { label: "Return", value: "+28.47%" },
    { label: "Forward-tested", value: "9 wks" },
  ],
  description:
    "Building Supabot — a systematic equity scanner that combines Reddit/Twitter sentiment signals with technical indicators to surface small-cap momentum trades.",
};

export default function ResearchInterests() {
  return (
    <section id="research" className="pt-10 pb-12">
      {/* Header */}
      <div className="space-y-1 mb-8">
        <p
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          Research Interests
        </p>
        <h2 className="text-xl font-bold text-primary">What I Think About</h2>
        <p className="text-sm text-secondary">
          Three threads connecting economics, data, and markets.
        </p>
      </div>

      {/* Interest cards */}
      <div className="grid gap-5 sm:grid-cols-3 mb-5">
        {interests.map((item) => (
          <article key={item.index} className="card p-6 flex flex-col gap-4">
            {/* Index chip */}
            <span
              className="font-mono text-xs font-medium self-start px-2 py-1 rounded"
              style={{
                color: "var(--accent)",
                backgroundColor:
                  "color-mix(in srgb, var(--accent) 10%, var(--bg-card))",
              }}
            >
              {item.index}
            </span>

            <div className="flex-1 space-y-2">
              <h3 className="text-sm font-semibold text-primary leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-secondary leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Methods */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                Methods
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.methods.map((m) => (
                  <span
                    key={m}
                    className="font-mono text-xs px-2 py-0.5 rounded-full border border-subtle text-secondary"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Coursework */}
            <div className="space-y-2 pt-1 border-t border-subtle">
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                Via
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.coursework.map((c) => (
                  <span
                    key={c}
                    className="text-xs px-2 py-0.5 rounded-full text-secondary"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--accent-green) 10%, var(--bg-card))",
                      color: "var(--accent-green)",
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* What I'm Working On */}
      <div
        className="card p-6 flex flex-col sm:flex-row gap-6 sm:items-center"
        style={{
          borderColor: "color-mix(in srgb, var(--accent) 30%, var(--border))",
        }}
      >
        {/* Live badge + text */}
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: "var(--accent-green)" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: "var(--accent-green)" }}
              />
            </span>
            <p
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent-green)" }}
            >
              What I&apos;m Working On
            </p>
          </div>
          <p className="text-sm font-semibold text-primary">Supabot</p>
          <p className="text-xs text-secondary leading-relaxed max-w-lg">
            {supabot.description}
          </p>
        </div>

        {/* Metrics */}
        <div className="flex gap-6 shrink-0">
          {supabot.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <p
                className="font-mono text-lg font-semibold"
                style={{ color: "var(--accent)" }}
              >
                {m.value}
              </p>
              <p className="text-xs text-secondary mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
