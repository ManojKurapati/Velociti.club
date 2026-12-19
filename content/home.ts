/** Home page copy. Section order matches the page. */

export const home = {
  meta: {
    title: "Velociti — AI-native enterprise engineering",
    description:
      "Our forward-deployed engineers learn how your business actually runs, build AI agents around it, and harden them into production systems across finance, sales, marketing and operations.",
  },
  hero: {
    eyebrow: "AI-native enterprise engineering",
    lines: ["Think Big.", "Think Different.", "Think Velociti."],
    subhead:
      "Our forward-deployed engineers learn how your business actually runs, build AI agents around it, and harden them into production systems across finance, sales, marketing and operations.",
    primary: { label: "Book an AI workflow audit", href: "/contact" },
    secondary: { label: "Explore solutions", href: "/solutions" },
    chips: ["Compliance-ready architecture", "Human-in-the-loop approvals", "Airgapped deployments"],
  },
  video: {
    eyebrow: "See Velociti at work",
    title: "See Velociti at work",
    playLabel: "Play the Velociti film with sound",
  },
  trustedBy: {
    line: "Trusted by teams in finance, energy, healthcare, manufacturing and technology",
    // Only list logos the client has approved. `approved: false` hides the logo.
    logos: [
      { name: "Alera Health", approved: true },
      { name: "OQpin", approved: true },
      { name: "L&M Energy", approved: true },
      { name: "Emersn", approved: true },
      { name: "JCS Info Solutions", approved: true },
      { name: "Bezvada Biomed", approved: true },
      { name: "African Atlantic", approved: true },
      { name: "Pohu Labs", approved: true },
      { name: "Xcelerate", approved: true },
      { name: "Lazard", approved: true },
      { name: "Premier Polypack Global", approved: true },
      { name: "GoMidas", approved: true },
      { name: "Zenith Group", approved: true },
    ],
  },
  cases: {
    eyebrow: "In production",
    title: "Solving the problems that move the business.",
    link: { label: "All customer stories", href: "/customers" },
  },
  operatingLayer: {
    eyebrow: "The operating layer",
    title: "From IT-dependent to AI-native.",
    body: "We don't bolt a chatbot onto your stack. We engineer one governed layer between the systems you run today and the agents that will run your work tomorrow.",
    layers: [
      { name: "Agents", items: ["Finance", "Sales", "Marketing", "Operations"], accent: true },
      { name: "Guardrails & approvals", items: ["Human-in-the-loop", "Evals"] },
      { name: "Knowledge & context", items: ["RAG", "Permissions"] },
      { name: "Engineered data", items: ["Pipelines", "Governance"] },
      { name: "Your systems", items: ["ERP", "CRM", "Epic", "SAP", "SharePoint"] },
    ],
    footnote: "Audit logs and observability across every layer.",
  },
  build: {
    eyebrow: "What we build",
    title: "AI that handles the work in every critical function. One set of controls.",
    cards: [
      { title: "Finance", proof: "Close · Reconciliation · FP&A", href: "/solutions#finance" },
      { title: "Sales", proof: "Outbound · Inbound · CRM hygiene", href: "/solutions#sales" },
      { title: "Marketing", proof: "Content · Campaigns · Reporting", href: "/solutions#marketing" },
      { title: "Operations", proof: "Approvals · Hand-offs · Exceptions", href: "/solutions#operations" },
      { title: "Customer Support", proof: "Voice · Chat · WhatsApp", href: "/solutions#support" },
      { title: "Enterprise Knowledge", proof: "Permission-aware RAG copilots", href: "/solutions#knowledge" },
    ],
  },
  products: {
    eyebrow: "Products",
    title: "Software that runs the company with you.",
    link: { label: "Explore products", href: "/products" },
  },
  howWeWork: {
    eyebrow: "How we work",
    title: "From how you work today to AI running in production.",
    steps: [
      { n: "01", title: "Map the work", body: "We sit with your teams and map how the work really gets done: every system, handoff and workaround." },
      { n: "02", title: "Build around it", body: "We build AI agents on your real data and show them working on one process, not on a slide." },
      { n: "03", title: "Run it in production", body: "We harden it with approvals, audit logs and monitoring, then hand your team the code and the keys." },
    ],
  },
  twoUp: [
    {
      eyebrow: "We build it",
      title: "Forward Deployed Engineers",
      body: "Engineers who sit with your team, write production code against your real systems, and hand you full ownership.",
      cta: { label: "Meet the engineers", href: "/engineers" },
      tone: "night" as const,
    },
    {
      eyebrow: "We decide what's worth building",
      title: "The AI Workflow Audit",
      body: "Thirty minutes with an engineer. You leave with a ranked map of where AI pays off first in your operations.",
      cta: { label: "Book a workflow audit", href: "/contact" },
      tone: "light" as const,
    },
  ],
  industries: {
    eyebrow: "Industries",
    title: "Industry agnostic. Operationally specific.",
    notListed: {
      title: "Not listed?",
      body: "Any regulated, process-heavy operation.",
      cta: "Talk to us →",
      href: "/contact",
    },
  },
  security: {
    eyebrow: "Security",
    title: "Built for regulated, mission-critical work.",
    cells: [
      { title: "Enterprise encryption", body: "AES-256 at rest and TLS 1.3 in transit, with keys you control." },
      { title: "Audit logs & observability", body: "Every prompt, tool call and approval is logged and traceable." },
      { title: "Human-in-the-loop", body: "Agents stop for a person whenever a decision matters." },
      { title: "Hallucination mitigation", body: "Grounded answers, citations and evals before anything ships." },
      { title: "Compliance readiness", body: "Architectures built to align with GDPR, UAE PDPL and SOC 2, plus sector rules such as HIPAA and banking regulations." },
      { title: "Private & airgapped", body: "Run in your VPC or fully offline inside your perimeter." },
    ],
    cta: { label: "Visit the Trust Center", href: "/trust" },
  },
  insights: {
    eyebrow: "Insights",
    title: "Field notes from production.",
    link: { label: "All insights", href: "/insights" },
  },
};
