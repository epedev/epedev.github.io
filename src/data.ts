export const profile = {
  handle: "epedev",
  host: "sec",
  role: "Developer learning offensive security",
  tagline: "security build log",
  headline: "I build security tooling and write down where it fails.",
  bio: "Self-directed, working toward web application security and bug bounty. So far: a honeypot log pipeline and an honest account of what its labels get wrong.",
  github: "https://github.com/epedev",
  // Add an address here and it will appear on the contact page.
  email: "",
};

export const projects = [
  {
    name: "Recon Aggregator",
    blurb:
      "Scope-first passive subdomain enumerator for bug bounty and authorized assessments. Queries public CT and passive DNS sources (crt.sh, Cert Spotter, HackerTarget), enforces YAML scope rules before storage, and records deduplicated assets with provenance in SQLite.",
    stack: ["Python", "httpx", "PyYAML", "SQLite"],
    repo: "https://github.com/epedev/recon-aggregator",
    linkLabel: "Read the code and specification",
  },
  {
    name: "VulnSight (Collab)",
    blurb:
      "Modular command-line web vulnerability scanner built as a 5-person graduation project. Combines explicit authorization, same-origin crawling, XSS/SQLi/command-injection/IDOR detection, OWASP Top 10 mapping, and HTML/Markdown/PDF/JSON reporting.",
    stack: ["Python", "requests", "BeautifulSoup", "Flask", "ReportLab", "pytest"],
    repo: "https://github.com/epedev/VulnSightz",
    linkLabel: "Read the code and docs",
  },
  {
    name: "Honeypot Telemetry Pipeline",
    blurb:
      "Ran a Flask decoy on a cloud VM and built a Postgres and Grafana pipeline to collect and label the attack traffic it received. The write-up covers where my labels were wrong.",
    stack: ["Flask", "Postgres", "Docker", "Grafana", "psycopg2"],
    repo: "https://github.com/epedev/honeypot-intel-platform",
    linkLabel: "Read the code and known defects",
  },
];

export const project = projects[2];

// Snapshot taken from the "14,307 honeypot requests" write-up (hand-copied there as well).
export const telemetry = {
  total: 14307,
  rows: [
    { cat: "sensitive_file_disclosure", n: 5673, pct: 39.7 },
    { cat: "unknown", n: 2906, pct: 20.3 },
    { cat: "scanner_fingerprint", n: 2888, pct: 20.2 },
    { cat: "rce_attempt", n: 1518, pct: 10.6 },
    { cat: "credential_access", n: 497, pct: 3.5 },
  ] as { cat: string; n: number; pct: number }[],
};
