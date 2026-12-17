/**
 * /products copy: Fabrik and FiBr. FiBr content is adapted from midascfo.com.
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
  /** Optional: the problems the product removes, as before → after. */
  pillars?: { eyebrow: string; title: string; items: { name: string; problem: string; fix: string }[] };
  /** Optional: the named agents inside the product. */
  team?: { eyebrow: string; title: string; lead: string; members: { name: string; role: string; does: string[] }[] };
  /** Optional: trust commitments specific to the product. */
  trust?: { title: string; items: { title: string; body: string }[] };
};

export const productsPage = {
  meta: {
    title: "Products",
    description: "Fabrik is the operations fabric for your company, with your culture built in. FiBr is your financial brain: clean books, a live view of profit and cash, and a forecast you can trust.",
  },
  hero: {
    eyebrow: "Products",
    title: "Two products. One governed foundation.",
    lead: "Fabrik runs how your company works. FiBr runs how your company thinks about money. Both sit on the systems you already use, and both ship with the approvals, audit logs and evals behind every Velociti deployment.",
  },
  illustrativeLabel: "Illustrative",
  together: {
    eyebrow: "Better together",
    title: "Operations and finance, finally reading from the same page.",
    body: "Fabrik knows what the business is doing. FiBr knows what it costs and what it earns. Run them together and every decision shows up with its financial impact attached.",
    points: [
      { title: "One source of truth", body: "The same governed data layer feeds both products, so operations and finance stop reconciling each other's numbers." },
      { title: "Decisions with context", body: "An approval in Fabrik carries its budget and cash impact from FiBr before anyone signs off." },
      { title: "Deployed by our engineers", body: "Forward deployed engineers connect both to your systems and hand over full ownership." },
    ],
  },
  cta: {
    title: "See Fabrik and FiBr on your own workflows.",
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
    name: "FiBr",
    category: "Financial brain",
    tagline: "Your financial brain.",
    lead: "FiBr gathers your financial data, keeps it clean and live, and forecasts from it. It reads the systems you already use, learns how your group actually works — entities, currencies, chart of accounts, rules and policies — and gives you books you can trust and a forecast you can act on.",
    summary: "Your company's financial brain: clean books, a live view of profit and cash, and a forecast you can trust.",
    pillars: {
      eyebrow: "The problem",
      title: "Finance has three blind spots: the mess, the lag and the guess.",
      items: [
        { name: "Clean", problem: "Your data is a mess. Ten versions of the truth, rebuilt by hand every month.", fix: "FiBr cleans and reconciles everything that already happened: bank, ledger and intercompany, in one clean ledger." },
        { name: "Live", problem: "Your data isn't being captured. Things happen every minute; the books catch up once a month.", fix: "FiBr captures every transaction as it happens, so your books are always live." },
        { name: "Foreseen", problem: "Your forecasts don't hold up. Built on messy, late data, a forecast is just a guess.", fix: "FiBr forecasts cash and P&L on data you can trust." },
      ],
    },
    capabilities: [
      { title: "Continuous close", body: "Books kept current, so month-end close becomes a review." },
      { title: "Accounts receivable", body: "Every receipt matched to its invoice." },
      { title: "Accounts payable", body: "Supplier invoices captured and categorised, including the ones that arrive by email or WhatsApp." },
      { title: "Bank reconciliation", body: "Every bank line matched to the ledger, with anything unmatched flagged and explained." },
      { title: "Revenue recognition", body: "Schedules prepared for complex revenue." },
      { title: "Multi-entity accounting", body: "Multi-currency and intercompany, tied out across the group." },
      { title: "Live reporting", body: "Management P&L and cash, always current." },
      { title: "Flexible reporting", body: "Reports shaped for every audience, from the board to the branch." },
      { title: "Ask anything", body: "Plain-English questions answered from your books, with every figure traced to source." },
    ],
    team: {
      eyebrow: "Teammates",
      title: "Five AI agents doing the financial engineering.",
      lead: "Each Teammate owns one part of the work and hands it to the next. They share memory and context, stay inside guardrails, and all of them answer to you.",
      members: [
        { name: "Reconciler", role: "Turns everything that already happened into one clean ledger.", does: ["Matches bank, ledger and card lines", "Ties out intercompany across entities", "Flags what doesn't match, and says why"] },
        { name: "Recorder", role: "Captures every transaction the moment it happens.", does: ["Reads invoices from email and WhatsApp", "Picks up payments from Stripe, Shopify and the bank", "Prepares each entry for your approval"] },
        { name: "Forecaster", role: "Models cash and P&L on numbers you can trust.", does: ["Keeps a rolling cash and P&L forecast", "Sets actuals against forecast as they land", "Explains what changed, and why"] },
        { name: "Analyst", role: "Answers in plain English, traced to source.", does: ["Answers questions about any number", "Opens the transactions behind every answer", "Explains a variance in a sentence"] },
        { name: "Auditor", role: "Keeps the record straight, so you never have to reconstruct it.", does: ["Logs every action every Teammate takes", "Routes every posting to a person for sign-off", "Keeps the full audit trail ready"] },
      ],
    },
    trust: {
      title: "Built to be trusted with your books.",
      items: [
        { title: "Read-only", body: "Connections to your banks, accounting system, ERP and POS are read-only. FiBr cannot make payments or move money." },
        { title: "A person approves", body: "FiBr prepares the work. A person signs off every posting." },
        { title: "Traced to source", body: "Every figure links back to the invoice, bank line or entry behind it." },
        { title: "Encrypted and logged", body: "Data is encrypted in transit and at rest, and every action is logged with who or what made it, and when." },
      ],
    },
    examples: [
      "\u201cWhy did margin drop last month?\u201d",
      "\u201cWhat does cash look like over the next 13 weeks?\u201d",
      "\u201cWhich receipts are still unmatched, and why?\u201d",
    ],
    connects: ["NetSuite", "Business Central", "QuickBooks Online", "Xero", "Zoho Books", "Tally", "Excel", "Finance inbox", "WhatsApp", "Bank feeds", "Stripe", "Shopify"],
    panel: {
      title: "ask-fibr.run",
      agent: "fibr · read-only · human approves every posting",
      lines: [
        { t: "08:30:01", level: "info", text: "Question: \u201cWhy did margin drop last month?\u201d" },
        { t: "08:30:02", level: "act", text: "Analyst is reading the books across 3 entities" },
        { t: "08:30:04", level: "ok", text: "Freight costs rose. Two entities changed carriers." },
        { t: "08:30:04", level: "info", text: "Answer traced to source · supplier invoices and bank lines linked" },
        { t: "08:30:05", level: "act", text: "Forecaster updated the cash and P&L forecast" },
        { t: "08:30:06", level: "wait", text: "1 accrual prepared → waiting for sign-off (Controller)" },
      ],
    },
    cta: { label: "See FiBr on your own books", href: "/contact" },
  },
];
