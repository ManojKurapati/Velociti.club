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
    /** Photo for the hero and card, shown in place of the illustration. See content/story-photos.ts. */
    photo?: { base: string; widths: number[]; alt: string };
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
    title: "Claims verified before they are sent.",
    industry: "Healthcare",
    industrySlug: "healthcare",
    weeks: 14,
    client: "Regional Healthcare Network",
    systems: ["Epic", "SharePoint", "AWS S3", "Private cloud"],
    solution: "Operations",
    headline: { value: "Pre-verified", label: "Claims checked before submission" },
    stats: [
      { value: "Pre-verified", label: "Claims checked before submission" },
      { value: "Approved", label: "A clinician signs off every exception" },
      { value: "Private", label: "Deployed on private cloud" },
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
  },
  {
    slug: "auto-loan-underwriting",
    title: "Every loan file ready to approve, fully audited.",
    industry: "Finance",
    industrySlug: "finance",
    weeks: 8,
    client: "[Client name or descriptor]",
    systems: ["Salesforce", "Equifax API", "Internal SQL", "SharePoint"],
    solution: "Finance",
    headline: { value: "Review-ready", label: "Underwriting files assembled for you" },
    stats: [
      { value: "Review-ready", label: "Underwriting files assembled for you" },
      { value: "Approved", label: "An underwriter signs off every decision" },
      { value: "Audited", label: "Every decision logged" },
    ],
    summary: "Underwriting agents that assemble the file, check bureau data and draft a decision for an underwriter to approve.",
    challenge: ["[client-approved copy]"],
    built: [
      "Agents that pull applicant data from Salesforce, call the Equifax API and assemble a complete underwriting file.",
      "Policy checks against internal SQL data, with a drafted recommendation routed to an underwriter for approval.",
      "An immutable audit trail on every decision, on every file.",
    ],
    timeline: [
      { phase: "Make you AI-ready", weeks: "Weeks 1–2", detail: "[client-approved copy]" },
      { phase: "Engineer your data", weeks: "Weeks 3–6", detail: "[client-approved copy]" },
      { phase: "Move you to AI-native", weeks: "Weeks 7–8", detail: "[client-approved copy]" },
    ],
  },
  {
    slug: "predictive-valve-telemetry",
    title: "Failing valves flagged before they fail.",
    industry: "Oil & Gas",
    industrySlug: "oil-gas",
    weeks: 12,
    client: "[Client name or descriptor]",
    systems: ["SAP PM", "Honeywell Forge", "Azure Blob", "TimescaleDB"],
    solution: "Operations",
    headline: { value: "Early", label: "Failing valves flagged ahead of time" },
    stats: [
      { value: "Early", label: "Failing valves flagged ahead of time" },
      { value: "Drafted", label: "Work orders raised in SAP PM" },
      { value: "Approved", label: "A planner signs off every work order" },
    ],
    summary: "Telemetry agents that flag failing valves early and raise maintenance work orders in SAP PM.",
    challenge: ["[client-approved copy]"],
    built: [
      "Pipelines that unify Honeywell Forge telemetry in TimescaleDB with history from Azure Blob.",
      "Anomaly agents that score valve and well health for early signs of failure.",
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
    title: "Defects caught at the station, in real time.",
    industry: "Automotive",
    industrySlug: "automotive",
    weeks: 10,
    client: "[Client name or descriptor]",
    systems: ["Siemens PLC", "Kafka", "AWS IoT Core", "PostgreSQL"],
    solution: "Operations",
    headline: { value: "Real-time", label: "Defects flagged at the station" },
    stats: [
      { value: "Real-time", label: "Defects flagged at the station" },
      { value: "Every unit", label: "Inspected on the line" },
      { value: "Exceptions", label: "All that inspectors handle" },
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
    now: ["Every claim pre-verified before submission", "Errors caught before the payer sees them", "A clinician approves every exception", "Deployed on private cloud, fully audited"],
    built: [
      { title: "Claim reasoning agents", line: "Read the encounter, payer rules and documents, then pre-verify each claim." },
      { title: "Clinician approval queue", line: "Every exception arrives with reasoning and source citations." },
      { title: "Private, audited deployment", line: "Immutable audit logs across Epic, SharePoint and S3." },
    ],
    result: "Claims verified before they are sent",
  },
  "auto-loan-underwriting": {
    chips: ["FILE 2290 · READY FOR REVIEW", "AUDIT LOG · EVERY DECISION"],
    before: ["Underwriting files assembled by hand", "Bureau checks run one at a time", "Audit trail pieced together afterwards"],
    now: ["Files assembled automatically", "Bureau and policy checks done up front", "Every decision in the audit log", "An underwriter approves every decision"],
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
    now: ["Failing valves flagged early", "One view of live and historical telemetry", "Work orders drafted in SAP PM", "A planner approves every work order"],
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
    now: ["Every unit inspected on the line", "Defects flagged in real time", "Results fed back to the line", "Inspectors handle exceptions only"],
    built: [
      { title: "Vision at the line", line: "Models inspect every unit and stream results as they happen." },
      { title: "Feedback to the PLC", line: "Defect flags returned to the line in real time, every inspection stored." },
      { title: "QA review queue", line: "Borderline cases go to an inspector, not a guess." },
    ],
    result: "Defects caught at the station",
  },
};

// Photos for the agent case studies: each industry's second photo, as graded by `npm run grade-images`.
const industryPhoto = (slug: string, alt: string) => ({ base: `/images/industries/${slug}-alt`, widths: [800, 1600, 2000], alt });
const agentPhotos: Record<string, NonNullable<NonNullable<CaseStudy["story"]>["photo"]>> = {
  "clinical-claim-pre-verification": industryPhoto("healthcare", "Two surgeons operating under theatre lights"),
  "auto-loan-underwriting": industryPhoto("finance", "Market charts across a wall of trading screens"),
  "predictive-valve-telemetry": industryPhoto("oil-gas", "An offshore rig at sunset"),
  "assembly-line-anomaly-detection": industryPhoto("automotive", "Orange robot arms along a car assembly line"),
};

export const caseStudies: CaseStudy[] = [
  ...productStories,
  ...agentCases.map((c) =>
    agentStories[c.slug]
      ? { ...c, story: { ...agentStories[c.slug], photo: agentPhotos[c.slug], steps: c.timeline.map((t, i) => ({ title: t.phase, when: t.weeks, line: PHASE_LINES[i] ?? "" })) } }
      : c,
  ),
];

export function getCase(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
