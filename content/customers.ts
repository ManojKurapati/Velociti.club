/**
 * Customer case studies. Add a new object to `caseStudies` to publish a new
 * case at /customers/<slug>. Anything unconfirmed stays in [brackets] and
 * renders as a visible placeholder.
 */

import { productStories } from "./product-stories";

export type CaseStat = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  /** Used for the filter pills; links to /industries/<slug> when that industry page exists. */
  industrySlug: string;
  /** Weeks from kickoff to production, when known. */
  weeks?: number;
  /** Velociti products used, e.g. ["Fabrik", "FiBr"]. */
  products?: string[];
  /** "What they have now" bullets. */
  outcomes?: string[];
  /** Short-form content for the visual story layout (Fabrik + FiBr stories). */
  story?: {
    /** Illustration for the hero; without one, the industry's photo or drawing is used. */
    art?: "manufacturing" | "logistics" | "trading" | "dealership" | "ecommerce" | "retail";
    chips: [string, string];
    before: string[];
    now: string[];
    /** Product stories: what each product does for this client. */
    fabrik?: string[];
    fibr?: string[];
    /** Agent stories: what was built, as short titled points. */
    built?: { title: string; line: string }[];
    steps: { title: string; line: string; when?: string }[];
    result: string;
  };
  client: string;
  systems: string[];
  solution: string;
  headline: CaseStat;
  stats: CaseStat[];
  summary: string;
  challenge: string[];
  built: string[];
  timeline: { phase: string; weeks: string; detail: string }[];
  quote?: { text: string; name: string; role: string; approval?: string };
};

export const customersPage = {
  meta: {
    title: "Customers",
    description: "AI in production, not in pilot. Case studies from manufacturing, logistics, trading, automotive, ecommerce, retail, healthcare, finance and energy groups running Velociti.",
  },
  eyebrow: "Customers",
  title: "AI in production. Not in pilot.",
  lead: "How large groups run their operations on Fabrik, close their books with FiBr, and put agents to work inside regulated operations.",
  filters: [
    { label: "All", value: "all" },
    { label: "Manufacturing", value: "manufacturing" },
    { label: "Shipping & Logistics", value: "logistics" },
    { label: "Trading & Distribution", value: "trading" },
    { label: "Automotive", value: "automotive" },
    { label: "Ecommerce", value: "ecommerce" },
    { label: "Retail", value: "retail" },
    { label: "Healthcare", value: "healthcare" },
    { label: "Finance", value: "finance" },
    { label: "Oil & Gas", value: "oil-gas" },
  ],
};

const agentCases: CaseStudy[] = [
  {
    slug: "clinical-claim-pre-verification",
    title: "99.2% accuracy on claim pre-verification.",
    industry: "Healthcare",
    industrySlug: "healthcare",
    weeks: 14,
    client: "Regional Healthcare Network",
    systems: ["Epic", "SharePoint", "AWS S3", "Private cloud"],
    solution: "Operations",
    headline: { value: "99.2%", label: "Claim pre-verification accuracy" },
    stats: [
      { value: "99.2%", label: "Pre-verification accuracy" },
      { value: "35%", label: "Faster claim processing" },
      { value: "HIPAA", label: "Compliant architecture" },
    ],
    summary: "Clinical claim reasoning agents that pre-verify claims inside Epic, with a clinician approving every exception.",
    challenge: [
      "[client-approved copy: the claims backlog, manual verification steps and denial rate before Velociti]",
    ],
    built: [
      "Claim reasoning agents that read the encounter, payer rules and supporting documents, then pre-verify each claim before submission.",
      "A clinician approval queue for every exception, with the agent's reasoning and source citations attached.",
      "A HIPAA-ready deployment on private cloud with immutable audit logs across Epic, SharePoint and S3.",
    ],
    timeline: [
      { phase: "Make you AI-ready", weeks: "Weeks 1–3", detail: "[client-approved copy]" },
      { phase: "Engineer your data", weeks: "Weeks 4–10", detail: "[client-approved copy]" },
      { phase: "Move you to AI-native", weeks: "Weeks 11–14", detail: "[client-approved copy]" },
    ],
    quote: {
      text: "Velociti deployed secure clinical claim reasoning agents that reduced manual verification overhead by 35%.",
      name: "Sarah Jenkins",
      role: "Director of Clinical Operations, Regional Healthcare Network",
      approval: "[Confirm written approval to publish name and quote]",
    },
  },
  {
    slug: "auto-loan-underwriting",
    title: "42% more auto-loans underwritten, fully audited.",
    industry: "Finance",
    industrySlug: "finance",
    weeks: 8,
    client: "[Client name or descriptor]",
    systems: ["Salesforce", "Equifax API", "Internal SQL", "SharePoint"],
    solution: "Finance",
    headline: { value: "+42%", label: "Underwriting throughput" },
    stats: [
      { value: "+42%", label: "Underwriting throughput" },
      { value: "−31%", label: "Review time" },
      { value: "100%", label: "Audit log coverage" },
    ],
    summary: "Underwriting agents that assemble the file, check bureau data and draft a decision for an underwriter to approve.",
    challenge: ["[client-approved copy]"],
    built: [
      "Agents that pull applicant data from Salesforce, call the Equifax API and assemble a complete underwriting file.",
      "Policy checks against internal SQL data, with a drafted recommendation routed to an underwriter for approval.",
      "An immutable audit trail on every decision, covering 100% of files.",
    ],
    timeline: [
      { phase: "Make you AI-ready", weeks: "Weeks 1–2", detail: "[client-approved copy]" },
      { phase: "Engineer your data", weeks: "Weeks 3–6", detail: "[client-approved copy]" },
      { phase: "Move you to AI-native", weeks: "Weeks 7–8", detail: "[client-approved copy]" },
    ],
  },
  {
    slug: "predictive-valve-telemetry",
    title: "18% less downtime from predictive telemetry.",
    industry: "Oil & Gas",
    industrySlug: "oil-gas",
    weeks: 12,
    client: "[Client name or descriptor]",
    systems: ["SAP PM", "Honeywell Forge", "Azure Blob", "TimescaleDB"],
    solution: "Operations",
    headline: { value: "−18%", label: "Unplanned downtime" },
    stats: [
      { value: "−18%", label: "Unplanned downtime" },
      { value: "−15%", label: "Maintenance OPEX" },
      { value: "94%", label: "Alert accuracy" },
    ],
    summary: "Telemetry agents that flag failing valves early and raise maintenance work orders in SAP PM.",
    challenge: ["[client-approved copy]"],
    built: [
      "Pipelines that unify Honeywell Forge telemetry in TimescaleDB with history from Azure Blob.",
      "Anomaly agents that score valve and well health, with 94% alert accuracy.",
      "Automatic draft work orders in SAP PM, approved by a maintenance planner.",
    ],
    timeline: [
      { phase: "Make you AI-ready", weeks: "Weeks 1–3", detail: "[client-approved copy]" },
      { phase: "Engineer your data", weeks: "Weeks 4–9", detail: "[client-approved copy]" },
      { phase: "Move you to AI-native", weeks: "Weeks 10–12", detail: "[client-approved copy]" },
    ],
  },
  {
    slug: "assembly-line-anomaly-detection",
    title: "24% faster QA with real-time defect vision.",
    industry: "Automotive",
    industrySlug: "automotive",
    weeks: 10,
    client: "[Client name or descriptor]",
    systems: ["Siemens PLC", "Kafka", "AWS IoT Core", "PostgreSQL"],
    solution: "Operations",
    headline: { value: "−24%", label: "QA cycle time" },
    stats: [
      { value: "−24%", label: "QA cycle time" },
      { value: "−12%", label: "Defects" },
      { value: "Real-time", label: "Detection latency" },
    ],
    summary: "Computer-vision agents on the assembly line that catch defects in real time and feed results back to the PLC.",
    challenge: ["[client-approved copy]"],
    built: [
      "Vision models at the line, streaming results through Kafka and AWS IoT Core.",
      "Real-time defect flags returned to Siemens PLCs, with every inspection stored in PostgreSQL.",
      "A QA review queue for borderline cases, so inspectors handle exceptions only.",
    ],
    timeline: [
      { phase: "Make you AI-ready", weeks: "Weeks 1–3", detail: "[client-approved copy]" },
      { phase: "Engineer your data", weeks: "Weeks 4–7", detail: "[client-approved copy]" },
      { phase: "Move you to AI-native", weeks: "Weeks 8–10", detail: "[client-approved copy]" },
    ],
  },
];

// Short-form content for the visual layout of the agent case studies.
// Step timing comes from each case's own timeline above.
const PHASE_LINES = [
  "Map systems, data and workflows. Ship one use case.",
  "Pipelines that clean, unify and govern the data.",
  "Agents in production. Code, runbooks and evals handed over.",
];

const agentStories: Record<string, Omit<NonNullable<CaseStudy["story"]>, "steps">> = {
  "clinical-claim-pre-verification": {
    chips: ["CLAIM 4821 · PRE-VERIFIED", "EXCEPTION · AWAITING CLINICIAN"],
    before: ["Every claim checked by hand", "Errors found after submission", "Clinical staff tied up in verification"],
    now: ["99.2% pre-verification accuracy", "35% faster claim processing", "A clinician approves every exception", "HIPAA-compliant, on private cloud"],
    built: [
      { title: "Claim reasoning agents", line: "Read the encounter, payer rules and documents, then pre-verify each claim." },
      { title: "Clinician approval queue", line: "Every exception arrives with reasoning and source citations." },
      { title: "Private, audited deployment", line: "Immutable audit logs across Epic, SharePoint and S3." },
    ],
    result: "Claims verified before they are sent",
  },
  "auto-loan-underwriting": {
    chips: ["FILE 2290 · READY FOR REVIEW", "AUDIT LOG · 100% COVERAGE"],
    before: ["Underwriting files assembled by hand", "Bureau checks run one at a time", "Audit trail pieced together afterwards"],
    now: ["+42% underwriting throughput", "−31% review time", "100% audit log coverage", "An underwriter approves every decision"],
    built: [
      { title: "File assembly agents", line: "Pull applicant data and bureau results into one complete file." },
      { title: "Policy checks", line: "A drafted recommendation, routed to an underwriter to approve." },
      { title: "Audit trail by default", line: "Every decision logged immutably, on every file." },
    ],
    result: "A complete file, ready to approve",
  },
  "predictive-valve-telemetry": {
    chips: ["VALVE V-117 · PRESSURE DRIFT", "WORK ORDER DRAFTED · SAP PM"],
    before: ["Failures found after they happened", "Telemetry spread across systems", "Maintenance planned reactively"],
    now: ["−18% unplanned downtime", "−15% maintenance OPEX", "94% alert accuracy", "A planner approves every work order"],
    built: [
      { title: "Unified telemetry", line: "Live and historical sensor data brought into one time-series store." },
      { title: "Anomaly agents", line: "Valve and well health scored for early signs of failure." },
      { title: "Drafted work orders", line: "Raised in SAP PM for a maintenance planner to approve." },
    ],
    result: "Failures flagged before they happen",
  },
  "assembly-line-anomaly-detection": {
    chips: ["STATION 14 · SCAN PASS", "DEFECT FLAGGED · REAL TIME"],
    before: ["Defects caught late in QA", "Manual inspection at line speed", "Inspection results not fed back to the line"],
    now: ["−24% QA cycle time", "−12% defects", "Defects flagged in real time", "Inspectors handle exceptions only"],
    built: [
      { title: "Vision at the line", line: "Models inspect every unit and stream results as they happen." },
      { title: "Feedback to the PLC", line: "Defect flags returned to the line in real time, every inspection stored." },
      { title: "QA review queue", line: "Borderline cases go to an inspector, not a guess." },
    ],
    result: "Defects caught at the station",
  },
};

export const caseStudies: CaseStudy[] = [
  ...productStories,
  ...agentCases.map((c) =>
    agentStories[c.slug]
      ? { ...c, story: { ...agentStories[c.slug], steps: c.timeline.map((t, i) => ({ title: t.phase, when: t.weeks, line: PHASE_LINES[i] ?? "" })) } }
      : c,
  ),
];

export function getCase(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
