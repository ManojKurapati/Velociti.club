/**
 * /products copy: Fabrik and Fibr.
 * Add a product by adding an object to `products`; the page, anchor pills,
 * Home teaser and chat answers pick it up.
 */
import type { RunLogLine } from "./solutions";

export type Product = {
  id: string;
  name: string;
  /** One-line category, shown as the eyebrow. */
  category: string;
  tagline: string;
  lead: string;
  /** Short line for cards and the Home teaser. */
  summary: string;
  capabilities: { title: string; body: string }[];
  /** "What you can ask / what it does" examples. */
  examples: string[];
  connects: string[];
  panel: { title: string; agent: string; lines: RunLogLine[] };
  cta: { label: string; href: string };
};

export const productsPage = {
  meta: {
    title: "Products",
    description: "Fabrik is the operations fabric for your company, with your culture built in. Fibr is the financial brain that keeps every number current, explained and ready to act on.",
  },
  hero: {
    eyebrow: "Products",
    title: "Two products. One governed foundation.",
    lead: "Fabrik runs how your company works. Fibr runs how your company thinks about money. Both sit on the systems you already use, and both ship with the approvals, audit logs and evals behind every Velociti deployment.",
  },
  illustrativeLabel: "Illustrative",
  together: {
    eyebrow: "Better together",
    title: "Operations and finance, finally reading from the same page.",
    body: "Fabrik knows what the business is doing. Fibr knows what it costs and what it earns. Run them together and every decision shows up with its financial impact attached.",
    points: [
      { title: "One source of truth", body: "The same governed data layer feeds both products, so operations and finance stop reconciling each other's numbers." },
      { title: "Decisions with context", body: "An approval in Fabrik carries its budget and cash impact from Fibr before anyone signs off." },
      { title: "Deployed by our engineers", body: "Forward deployed engineers connect both to your systems and hand over full ownership." },
    ],
  },
  cta: {
    title: "See Fabrik and Fibr on your own workflows.",
    button: { label: "Book a product demo", href: "/contact" },
  },
};

export const products: Product[] = [
  {
    id: "fabrik",
    name: "Fabrik",
    category: "Operations fabric",
    tagline: "The operations fabric of your company, with your culture woven in.",
    lead: "Fabrik connects the systems, workflows and people that run your business into one living fabric. It doesn't just move work from step to step. It carries how your company likes to work — its values, standards and rituals — into every hand-off, approval and decision.",
    summary: "Your company's operations fabric, with culture woven in.",
    capabilities: [
      { title: "One fabric across your systems", body: "Connects ERP, CRM, HR, ticketing and documents so work flows end to end without re-keying or chasing." },
      { title: "Culture built into the work", body: "Your values, decision principles and ways of working are encoded as guidance and guardrails, so the right behaviour is the default path." },
      { title: "Workflows that run themselves", body: "Agents handle routine steps, route exceptions to the right owner and stop for a person whenever a decision matters." },
      { title: "Onboarding and knowledge", body: "New joiners learn how things are done here from the fabric itself: playbooks, context and the reasoning behind past decisions." },
      { title: "Rituals and recognition", body: "Stand-ups, reviews, retros and recognition moments are scheduled, prepared and followed up, so culture is practised, not just written down." },
      { title: "A live view of operations", body: "See what is moving, what is stuck and why, across every team, with a full audit trail behind it." },
    ],
    examples: [
      "\u201cWhat is blocking the onboarding of our new supplier?\u201d",
      "\u201cHow do we normally handle a rush order from a key account?\u201d",
      "\u201cWho needs to approve this, and what do our principles say?\u201d",
    ],
    connects: ["ERP", "CRM", "HRIS", "Ticketing", "Slack & Teams", "SharePoint & Drive"],
    panel: {
      title: "supplier-onboarding.run",
      agent: "fabrik · operations fabric",
      lines: [
        { t: "09:12:04", level: "info", text: "New supplier request from Procurement · 6 steps in the fabric" },
        { t: "09:12:06", level: "act", text: "Collected documents · compliance checks passed" },
        { t: "09:12:09", level: "info", text: "Principle applied: \u201cTwo quotes above threshold\u201d · 1 quote missing" },
        { t: "09:12:10", level: "wait", text: "Exception routed to Category Lead with context and options" },
        { t: "09:41:30", level: "ok", text: "Approved with note · supplier created in ERP" },
        { t: "09:41:31", level: "ok", text: "Requester and team notified · playbook updated with the decision" },
      ],
    },
    cta: { label: "See Fabrik in action", href: "/contact" },
  },
  {
    id: "fibr",
    name: "Fibr",
    category: "Financial brain",
    tagline: "The financial brain of your company.",
    lead: "Fibr reads your ledgers, bank feeds, billing and plans, and keeps a live, explained picture of the company's money. Ask it anything a great CFO would know — cash, margin, runway, variance — and get an answer with the numbers and the reasoning behind it.",
    summary: "Your company's financial brain: every number current and explained.",
    capabilities: [
      { title: "Always-current books", body: "Transactions categorised and reconciled continuously, so the picture is today's, not last month's." },
      { title: "Cash and runway", body: "Live cash position, collections and commitments, with a forward view of runway that updates as the business does." },
      { title: "Forecasts and scenarios", body: "Rolling forecasts and what-if scenarios built from your actuals, with the assumptions laid out and editable." },
      { title: "Variance, explained", body: "When a number moves, Fibr says why: which customers, costs or timing drove it, traced back to source." },
      { title: "Ask your finances", body: "Plain-language questions answered with figures, charts and citations to the underlying entries." },
      { title: "Board and investor reporting", body: "Management packs, KPI dashboards and investor updates drafted from the same numbers, ready for review." },
    ],
    examples: [
      "\u201cHow many months of runway do we have if hiring slips a quarter?\u201d",
      "\u201cWhy is gross margin down versus last month?\u201d",
      "\u201cWhich invoices should we chase this week?\u201d",
    ],
    connects: ["Accounting & ERP", "Bank feeds", "Billing & payments", "Payroll", "CRM", "Spreadsheets"],
    panel: {
      title: "ask-fibr.run",
      agent: "fibr · financial brain",
      lines: [
        { t: "08:30:01", level: "info", text: "Question: \u201cWhy is gross margin down versus last month?\u201d" },
        { t: "08:30:02", level: "act", text: "Compared actuals across ledger, billing and payroll" },
        { t: "08:30:03", level: "info", text: "Three drivers found: hosting costs, one-off discount, revenue timing" },
        { t: "08:30:04", level: "ok", text: "Answer drafted with figures and links to source entries" },
        { t: "08:30:04", level: "wait", text: "Reclassification suggested → approval requested (Finance Lead)" },
        { t: "08:42:17", level: "ok", text: "Approved · forecast updated · note added to the management pack" },
      ],
    },
    cta: { label: "See Fibr in action", href: "/contact" },
  },
];
