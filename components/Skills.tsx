const skillGroups = [
  {
    category: "Languages & Data",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 80 },
      { name: "R", level: 60 },
    ],
  },
  {
    category: "Libraries",
    skills: [
      { name: "pandas", level: 88 },
      { name: "scikit-learn", level: 75 },
      { name: "Plotly", level: 78 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: 82 },
      { name: "Jupyter", level: 90 },
      { name: "Excel / Sheets", level: 85 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-12">
      <div className="space-y-1 mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Skills
        </p>
        <h2 className="text-xl font-bold text-primary">Technical Toolkit</h2>
        <p className="text-sm text-secondary">
          Languages, libraries, and tools I work with.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.category} className="card p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-secondary">
              {group.category}
            </h3>
            <ul className="space-y-3">
              {group.skills.map((skill) => (
                <li key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-primary">{skill.name}</span>
                    <span className="text-secondary">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--border)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, var(--accent), var(--accent-green))`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
