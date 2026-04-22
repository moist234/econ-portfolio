const projects = [
  {
    title: "Fraud Detection: Metrics that Matter",
    description:
      "Evaluated a logistic regression fraud detector on 284,807 credit card transactions (0.172% fraud rate). Exposed the accuracy paradox — naive baseline hits 99.83% accuracy with zero fraud caught. Swept classification thresholds to find the F1-optimal cutoff, then applied a 500-investigation capacity constraint to select a business-driven operating point, surfacing the Recall/Precision tradeoff for a VP of Risk.",
    tags: ["Python", "scikit-learn", "pandas", "matplotlib"],
    github:
      "https://github.com/moist234/ECON3916-Statistical-Machine-Learning/blob/main/lab-18/lab_18_model_evaluation.ipynb",
    demo: "",
    metric: "284,807 transactions",
  },
  {
    title: "Clustering World Economies with K-Means & PCA",
    description:
      "Applied unsupervised ML to World Bank development indicators for ~160 countries. Selected K=4 via elbow method and silhouette analysis — clusters aligned closely with the World Bank's official income tiers. GDP per capita and infant mortality drove cluster separation, explaining the majority of PC1 variance. Extended the pipeline to California Housing data to confirm generalizability.",
    tags: ["Python", "scikit-learn", "wbgapi", "pandas", "matplotlib"],
    github:
      "https://github.com/moist234/ECON3916-Statistical-Machine-Learning/blob/main/lab-22/lab-ch22-guided.ipynb",
    demo: "",
    metric: "~160 countries",
  },
  {
    title: "The Polynomial Trap: Bias-Variance Tradeoff",
    description:
      "Fit polynomial regression models (degree 1–15) on synthetic sine-wave data to empirically demonstrate the bias-variance tradeoff — training error drops monotonically while test error forms a U-shape, with degrees 3–5 identified as optimal. Implemented K-fold CV from scratch; CV-selected degree matched the true test-optimal. Applied findings to the Ames Housing dataset (1,460 obs, 80 features): a parsimonious 5-feature model outperformed a kitchen-sink model on CV RMSE despite lower training R².",
    tags: ["Python", "NumPy", "scikit-learn", "Matplotlib", "Plotly"],
    github:
      "https://github.com/moist234/ECON3916-Statistical-Machine-Learning/blob/main/lab-15/Lab15_RegressionToML.ipynb",
    demo: "",
    metric: "1,460 obs · degree 1–15",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pt-10 pb-12">
      <SectionHeader
        label="Projects"
        title="Data Science Work"
        subtitle="A selection of quantitative and analytical projects."
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  title,
  description,
  tags,
  github,
  demo,
  metric,
}: (typeof projects)[0]) {
  return (
    <article className="card p-6 flex flex-col gap-3 group">
      {/* Metric chip */}
      <div className="text-xs font-mono px-2 py-1 rounded self-start"
        style={{ backgroundColor: "color-mix(in srgb, var(--accent-green) 12%, var(--bg-card))", color: "var(--accent-green)" }}>
        {metric}
      </div>

      <div className="flex-1 space-y-2">
        <h3 className="text-sm font-semibold text-primary">{title}</h3>
        <p className="text-xs text-secondary leading-relaxed">{description}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-2 py-0.5 rounded-full border border-subtle text-secondary"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 pt-1">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer"
            className="font-mono text-xs font-medium flex items-center gap-1 text-secondary hover:text-primary transition-colors">
            <GitHubIcon /> GitHub
          </a>
        )}
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer"
            className="text-xs font-medium flex items-center gap-1 transition-colors hover:opacity-80"
            style={{ color: "var(--accent)" }}>
            <ExternalLinkIcon /> Live Demo
          </a>
        )}
      </div>
    </article>
  );
}

function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        {label}
      </p>
      <h2 className="text-xl font-bold text-primary">{title}</h2>
      <p className="text-sm text-secondary">{subtitle}</p>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
