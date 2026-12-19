/**
 * /products copy: Fabrik and FiBr.
 * Add a product by adding an object to `products`; the page, anchor pills,
 * Home teaser and chat answers pick it up.
 */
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
  /** Questions for the self-typing Ask demo, each with a short illustrative answer. */
  examples: { q: string; a: string; sources: string[] }[];
  /** Which signature visual leads the section. */
  visual: "weave" | "ask";
  connects: string[];
  cta: { label: string; href: string };
  /** Optional: the problems the product removes, as before → after. */
  pillars?: { eyebrow: string; title: string; items: { name: string; visual: "clean" | "live" | "foreseen"; problem: string; fix: string }[] };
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
    title: "Build the momentum. Track the math.",
    lead: "Fabrik keeps every team working the way you want the company run. FiBr shows you where your money is today and where it is heading. Both work with the software you already have, so nothing needs replacing.",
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
  stories: {
    eyebrow: "In production",
    title: "Running inside groups that have every kind of complexity.",
    link: { label: "All customer stories", href: "/customers" },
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
    lead: "Fabrik weaves your systems, workflows and people into one living fabric, and carries how your company likes to work into every hand-off, approval and decision.",
    visual: "weave",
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
      { q: "What is blocking the onboarding of our new supplier?", a: "One step. A second quote is missing, and it is with the Category Lead.", sources: ["Procurement workflow", "Sourcing principle"] },
      { q: "How do we normally handle a rush order from a key account?", a: "The ops lead approves the same day and the account owner calls the customer.", sources: ["Rush-order playbook", "Past decisions"] },
      { q: "Who needs to approve this, and what do our principles say?", a: "Finance and the Category Lead. The principle: two quotes above the threshold.", sources: ["Approval matrix", "Company principles"] },
    ],
    connects: ["ERP", "CRM", "HRIS", "Ticketing", "Slack & Teams", "SharePoint & Drive"],
    cta: { label: "See Fabrik in action", href: "/contact" },
  },
  {
    id: "fibr",
    name: "FiBr",
    category: "Financial brain",
    tagline: "Your financial brain.",
    lead: "FiBr gathers your financial data, keeps it clean and live, and forecasts from it. Books you can trust, and a forecast you can act on.",
    visual: "ask",
    summary: "Your company's financial brain: clean books, a live view of profit and cash, and a forecast you can trust.",
    pillars: {
      eyebrow: "The problem",
      title: "Finance has three blind spots: the mess, the lag and the guess.",
      items: [
        { name: "Clean", visual: "clean", problem: "Ten versions of the truth, rebuilt by hand every month.", fix: "Everything that already happened, reconciled into one clean ledger." },
        { name: "Live", visual: "live", problem: "Things happen every minute. The books catch up once a month.", fix: "Every transaction captured the moment it happens." },
        { name: "Foreseen", visual: "foreseen", problem: "Built on messy, late data, a forecast is just a guess.", fix: "Cash and P&L forecast on numbers you can trust." },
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
      lead: "Each Teammate owns one part of the work and hands it to the next. All of them answer to you.",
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
      { q: "Why did margin drop last month?", a: "Freight costs rose. Two entities changed carriers.", sources: ["Supplier invoices", "Bank lines"] },
      { q: "What does cash look like over the next 13 weeks?", a: "Positive throughout. The low point comes after the quarterly tax payment.", sources: ["Cash forecast", "Open payables"] },
      { q: "Which receipts are still unmatched, and why?", a: "Four, all from one customer who paid several invoices in a single transfer.", sources: ["Bank feed", "Open receivables"] },
    ],
    connects: ["NetSuite", "Business Central", "QuickBooks Online", "Xero", "Zoho Books", "Tally", "Excel", "Finance inbox", "WhatsApp", "Bank feeds", "Stripe", "Shopify"],
    cta: { label: "See FiBr on your own books", href: "/contact" },
  },
];
