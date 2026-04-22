const CONTACT = {
  email: "jordicv08@gmail.com",
  linkedin: "https://www.linkedin.com/in/jordi-visser",
};

export default function Contact() {
  return (
    <section id="contact" className="py-12">
      <div className="space-y-1 mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Contact
        </p>
        <h2 className="text-xl font-bold text-primary">Get in Touch</h2>
        <p className="text-sm text-secondary">
          Open to research, internship, and collaboration opportunities.
        </p>
      </div>

      <div className="card p-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <p className="text-sm text-secondary max-w-sm">
          Feel free to reach out via email or connect on LinkedIn — I&apos;d love to
          chat about data, markets, or new opportunities.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <EmailIcon />
            Email Me
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium card hover:shadow-none text-primary"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-secondary">
        © {new Date().getFullYear()} Jordi Visser · Built with Next.js & Tailwind CSS
      </p>
    </section>
  );
}

function EmailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
